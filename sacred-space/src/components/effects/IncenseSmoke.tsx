import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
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
}

export function IncenseSmoke({ active }: Props) {
  const opacity1 = useSharedValue(0);
  const y1 = useSharedValue(0);
  const x1 = useSharedValue(0);

  const opacity2 = useSharedValue(0);
  const y2 = useSharedValue(0);
  const x2 = useSharedValue(0);

  useEffect(() => {
    if (active) {
      opacity1.value = withRepeat(
        withSequence(
          withTiming(0.7, { duration: 800 }),
          withTiming(0, { duration: 1200 })
        ),
        -1,
        false
      );
      y1.value = withRepeat(
        withTiming(-60, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
      x1.value = withRepeat(
        withSequence(
          withTiming(8, { duration: 1000 }),
          withTiming(-8, { duration: 1000 })
        ),
        -1,
        true
      );

      opacity2.value = withRepeat(
        withSequence(
          withTiming(0, { duration: 400 }),
          withTiming(0.5, { duration: 600 }),
          withTiming(0, { duration: 1000 })
        ),
        -1,
        false
      );
      y2.value = withRepeat(
        withTiming(-80, { duration: 2400, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
      x2.value = withRepeat(
        withSequence(
          withTiming(-10, { duration: 1200 }),
          withTiming(10, { duration: 1200 })
        ),
        -1,
        true
      );
    } else {
      opacity1.value = withTiming(0);
      opacity2.value = withTiming(0);
    }
  }, [active]);

  const s1 = useAnimatedStyle(() => ({
    opacity: opacity1.value,
    transform: [{ translateY: y1.value }, { translateX: x1.value }],
  }));
  const s2 = useAnimatedStyle(() => ({
    opacity: opacity2.value,
    transform: [{ translateY: y2.value }, { translateX: x2.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.smoke, styles.smoke1, s1]} />
      <Animated.View style={[styles.smoke, styles.smoke2, s2]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', top: -20, alignSelf: 'center' },
  smoke: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(200,200,220,0.6)',
  },
  smoke1: { left: -7 },
  smoke2: { left: -4, width: 18, height: 18, borderRadius: 9 },
});
