import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const DURATIONS = [5, 10, 15, 20];

function fmt(secs: number): string {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function MeditationTimer() {
  const [duration, setDuration] = useState(10);
  const [remaining, setRemaining] = useState(10 * 60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const breatheScale = useSharedValue(1);

  useEffect(() => {
    if (running) {
      breatheScale.value = withRepeat(
        withSequence(
          withTiming(1.25, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1.0, { duration: 4000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            setRunning(false);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    } else {
      breatheScale.value = withTiming(1);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const breatheStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breatheScale.value }],
  }));

  const handleStart = () => {
    setRemaining(duration * 60);
    setRunning(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleStop = () => {
    setRunning(false);
    setRemaining(duration * 60);
  };

  const progress = running ? 1 - remaining / (duration * 60) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meditation Timer</Text>

      {!running && (
        <View style={styles.durationRow}>
          {DURATIONS.map((d) => (
            <Pressable
              key={d}
              onPress={() => {
                setDuration(d);
                setRemaining(d * 60);
              }}
              style={[styles.dBtn, duration === d && styles.dBtnActive]}
            >
              <Text style={[styles.dBtnText, duration === d && styles.dBtnTextActive]}>
                {d}m
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <Animated.View style={[styles.orb, breatheStyle]}>
        <Text style={styles.orbEmoji}>🧘</Text>
        <Text style={styles.timer}>{fmt(remaining)}</Text>
      </Animated.View>

      {running && (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      )}

      <Text style={styles.breathe}>{running ? 'Breathe in… breathe out…' : 'Choose duration'}</Text>

      {running ? (
        <Pressable onPress={handleStop} style={styles.btn}>
          <Text style={styles.btnText}>End Session</Text>
        </Pressable>
      ) : (
        <Pressable onPress={handleStart} style={[styles.btn, styles.btnStart]}>
          <Text style={styles.btnText}>Begin</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 14, padding: 16 },
  title: { fontSize: 16, color: '#FFB300', fontWeight: '700' },
  durationRow: { flexDirection: 'row', gap: 8 },
  dBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#5c2a00',
    backgroundColor: 'transparent',
  },
  dBtnActive: { backgroundColor: '#CC5500', borderColor: '#CC5500' },
  dBtnText: { color: '#D4A060', fontSize: 13 },
  dBtnTextActive: { color: '#FFF' },
  orb: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#1f1000',
    borderWidth: 2,
    borderColor: '#CC5500',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  orbEmoji: { fontSize: 36 },
  timer: { fontSize: 22, color: '#FFB300', fontWeight: '700', fontVariant: ['tabular-nums'] },
  progressTrack: {
    width: '80%',
    height: 4,
    backgroundColor: '#2d1a00',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#CC5500', borderRadius: 2 },
  breathe: { fontSize: 12, color: '#D4A060', opacity: 0.8 },
  btn: {
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: '#5c2a00',
  },
  btnStart: { backgroundColor: '#CC5500' },
  btnText: { color: '#FFF', fontSize: 15, fontWeight: '600' },
});
