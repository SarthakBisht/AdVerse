import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface Props {
  active: boolean;
  size?: number;
}

export function DiyaFlame({ active, size = 32 }: Props) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    if (active) {
      opacity.value = withTiming(1, { duration: 300 });
      scale.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 400, easing: Easing.out(Easing.ease) }),
          withTiming(0.9, { duration: 400, easing: Easing.in(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      opacity.value = withTiming(0, { duration: 400 });
      scale.value = withTiming(1);
    }
  }, [active]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, { width: size, height: size }, animStyle]}>
      <Text style={{ fontSize: size * 0.85 }}>🔥</Text>
      <View style={[styles.glow, { width: size * 1.6, height: size * 1.6, borderRadius: size }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  glow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 140, 0, 0.18)',
  },
});
