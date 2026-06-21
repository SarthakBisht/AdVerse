import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { InteractionId } from '@/data/faiths';
import { FaithTheme } from '@/theme';

interface Action {
  id: InteractionId;
  emoji: string;
  label: string;
}

const ACTIONS: Record<InteractionId, Action> = {
  bell:       { id: 'bell',       emoji: '🔔', label: 'Ring Bell' },
  diya:       { id: 'diya',       emoji: '🪔', label: 'Light Diya' },
  flower:     { id: 'flower',     emoji: '🌸', label: 'Offer Flowers' },
  incense:    { id: 'incense',    emoji: '🌿', label: 'Incense' },
  aarti:      { id: 'aarti',      emoji: '🎵', label: 'Aarti' },
  candle:     { id: 'candle',     emoji: '🕯️', label: 'Light Candle' },
  tasbih:     { id: 'tasbih',     emoji: '📿', label: 'Tasbih' },
  qibla:      { id: 'qibla',      emoji: '🧭', label: 'Qibla' },
  meditation: { id: 'meditation', emoji: '🧘', label: 'Meditate' },
};

interface Props {
  interactions: InteractionId[];
  theme: FaithTheme;
  onAction: (id: InteractionId) => void;
  activeIds?: Set<InteractionId>;
}

function ActionButton({
  action,
  theme,
  onPress,
  active,
}: {
  action: Action;
  theme: FaithTheme;
  onPress: () => void;
  active: boolean;
}) {
  const scale = useSharedValue(1);

  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    scale.value = withSequence(
      withSpring(0.85, { damping: 6 }),
      withSpring(1.1, { damping: 8 }),
      withSpring(1)
    );
    onPress();
  };

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        style={[
          styles.btn,
          {
            backgroundColor: active ? theme.primary : theme.card,
            borderColor: active ? theme.accent : theme.primary,
          },
          style,
        ]}
      >
        <Text style={styles.emoji}>{action.emoji}</Text>
        <Text style={[styles.label, { color: active ? '#FFF' : theme.subtext }]}>{action.label}</Text>
      </Animated.View>
    </Pressable>
  );
}

export function InteractionBar({ interactions, theme, onAction, activeIds = new Set() }: Props) {
  return (
    <View style={styles.bar}>
      {interactions.map((id) => (
        <ActionButton
          key={id}
          action={ACTIONS[id]}
          theme={theme}
          onPress={() => onAction(id)}
          active={activeIds.has(id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  btn: {
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 2,
    minWidth: 72,
  },
  emoji: { fontSize: 20 },
  label: { fontSize: 10, fontWeight: '600' },
});
