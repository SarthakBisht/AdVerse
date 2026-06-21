import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

interface Props {
  lit: boolean;
  size?: number;
  label?: string;
}

export function CandleLight({ lit, size = 44, label }: Props) {
  const flicker = useSharedValue(1);

  useEffect(() => {
    if (lit) {
      flicker.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 350 }),
          withTiming(0.8, { duration: 350 }),
          withTiming(1.1, { duration: 250 }),
          withTiming(0.9, { duration: 250 })
        ),
        -1,
        true
      );
    } else {
      flicker.value = withTiming(0);
    }
  }, [lit]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: flicker.value }],
    opacity: lit ? 1 : 0.25,
  }));

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.flame, style]}>
        <Text style={{ fontSize: size * 0.6 }}>🕯️</Text>
      </Animated.View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 4 },
  flame: { alignItems: 'center' },
  label: { fontSize: 11, color: '#D4A96A', textAlign: 'center' },
});
