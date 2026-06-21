import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { ShrineElement } from '@/data/faiths';
import { FaithTheme } from '@/theme';

interface Props {
  element: ShrineElement;
  theme: FaithTheme;
  onPress?: () => void;
}

export function DeitySlot({ element, theme, onPress }: Props) {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.9, { damping: 5 }),
      withSpring(1.08, { damping: 8 }),
      withSpring(1)
    );
    glow.value = withSequence(
      withTiming(1, { duration: 200 }),
      withTiming(0, { duration: 600 })
    );
    onPress?.();
  };

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value * 0.5,
  }));

  return (
    <Pressable onPress={handlePress}>
      <Animated.View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.accent }, animStyle]}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.glow,
            { backgroundColor: theme.accent },
            glowStyle,
          ]}
        />
        <Text style={styles.emoji}>{element.emoji}</Text>
        <Text style={[styles.name, { color: theme.text }]}>{element.name}</Text>
        <Text style={[styles.blurb, { color: theme.subtext }]}>{element.blurb}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 88,
    minHeight: 100,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    gap: 3,
    overflow: 'hidden',
  },
  glow: { borderRadius: 16 },
  emoji: { fontSize: 34 },
  name: { fontSize: 11, fontWeight: '700', textAlign: 'center' },
  blurb: { fontSize: 9, textAlign: 'center', opacity: 0.8, lineHeight: 12 },
});
