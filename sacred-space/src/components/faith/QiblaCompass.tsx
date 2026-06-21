import React, { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

// Magnetometer is only available on real devices. We degrade gracefully.
let Magnetometer: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  Magnetometer = require('expo-sensors').Magnetometer;
} catch {
  // not available
}

interface Props {
  latitude?: number;
  longitude?: number;
}

// Mecca coordinates
const MECCA_LAT = 21.4225;
const MECCA_LNG = 39.8262;

function calculateQibla(lat: number, lng: number): number {
  const dLng = ((MECCA_LNG - lng) * Math.PI) / 180;
  const latRad = (lat * Math.PI) / 180;
  const meccaLatRad = (MECCA_LAT * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(meccaLatRad);
  const x =
    Math.cos(latRad) * Math.sin(meccaLatRad) -
    Math.sin(latRad) * Math.cos(meccaLatRad) * Math.cos(dLng);
  const bearing = (Math.atan2(y, x) * 180) / Math.PI;
  return (bearing + 360) % 360;
}

export function QiblaCompass({ latitude = 28.6139, longitude = 77.209 }: Props) {
  const [heading, setHeading] = useState(0);
  const [available, setAvailable] = useState(false);
  const subRef = useRef<any>(null);
  const rotate = useSharedValue(0);

  const qiblaAngle = calculateQibla(latitude, longitude);

  useEffect(() => {
    if (!Magnetometer || Platform.OS === 'web') return;

    Magnetometer.isAvailableAsync().then((avail: boolean) => {
      setAvailable(avail);
      if (!avail) return;
      Magnetometer.setUpdateInterval(200);
      subRef.current = Magnetometer.addListener(({ x, y }: { x: number; y: number }) => {
        const angle = (Math.atan2(y, x) * 180) / Math.PI;
        const normalized = (angle + 360) % 360;
        setHeading(normalized);
      });
    });
    return () => subRef.current?.remove();
  }, []);

  const needleAngle = (qiblaAngle - heading + 360) % 360;

  useEffect(() => {
    rotate.value = withSpring(needleAngle, { damping: 14 });
  }, [needleAngle]);

  const needleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Qibla Direction</Text>
      <View style={styles.compass}>
        <Text style={styles.compassRing}>⬤</Text>
        {['N', 'E', 'S', 'W'].map((d, i) => (
          <Text key={d} style={[styles.cardinal, { transform: [{ rotate: `${i * 90}deg` }, { translateY: -52 }] }]}>
            {d}
          </Text>
        ))}
        <Animated.View style={[styles.needle, needleStyle]}>
          <Text style={styles.needleEmoji}>🕌</Text>
        </Animated.View>
      </View>
      {!available && (
        <Text style={styles.unavailable}>
          Magnetometer not available.{'\n'}Face {qiblaAngle.toFixed(0)}° from North.
        </Text>
      )}
      <Text style={styles.sub}>{qiblaAngle.toFixed(1)}° from North</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 8, padding: 16 },
  label: { fontSize: 16, color: '#C5A028', fontWeight: '700' },
  compass: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#1B7A4A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: '#0a2d1a',
  },
  compassRing: { position: 'absolute', fontSize: 1, color: 'transparent' },
  cardinal: {
    position: 'absolute',
    fontSize: 12,
    color: '#7EC8A0',
    fontWeight: '700',
  },
  needle: { alignItems: 'center', justifyContent: 'center' },
  needleEmoji: { fontSize: 30 },
  unavailable: { fontSize: 12, color: '#7EC8A0', textAlign: 'center', opacity: 0.8 },
  sub: { fontSize: 12, color: '#7EC8A0', opacity: 0.7 },
});
