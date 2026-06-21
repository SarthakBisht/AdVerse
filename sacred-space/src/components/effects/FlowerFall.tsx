import React, { useEffect, useRef } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  runOnJS,
  Easing,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const PETALS = ['🌸', '🌺', '🌼', '🌻', '💐'];

interface Petal {
  id: number;
  emoji: string;
  x: number;
  delay: number;
}

function PetalView({ petal, onDone }: { petal: Petal; onDone: (id: number) => void }) {
  const y = useSharedValue(-40);
  const opacity = useSharedValue(1);
  const rotate = useSharedValue(0);

  useEffect(() => {
    y.value = withDelay(
      petal.delay,
      withTiming(700, { duration: 2200, easing: Easing.linear }, (finished) => {
        if (finished) runOnJS(onDone)(petal.id);
      })
    );
    opacity.value = withDelay(
      petal.delay + 1600,
      withTiming(0, { duration: 600 })
    );
    rotate.value = withDelay(
      petal.delay,
      withTiming(360, { duration: 2200, easing: Easing.linear })
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }, { rotate: `${rotate.value}deg` }],
    opacity: opacity.value,
    left: petal.x,
  }));

  return (
    <Animated.View style={[styles.petal, style]}>
      <Text style={{ fontSize: 22 }}>{petal.emoji}</Text>
    </Animated.View>
  );
}

interface Props {
  trigger: number;
}

export function FlowerFall({ trigger }: Props) {
  const [petals, setPetals] = React.useState<Petal[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (trigger === 0) return;
    const newPetals: Petal[] = Array.from({ length: 8 }, (_, i) => ({
      id: nextId.current++,
      emoji: PETALS[Math.floor(Math.random() * PETALS.length)],
      x: Math.random() * (width - 40),
      delay: i * 150,
    }));
    setPetals((p) => [...p, ...newPetals]);
  }, [trigger]);

  const handleDone = (id: number) => {
    setPetals((p) => p.filter((pet) => pet.id !== id));
  };

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {petals.map((p) => (
        <PetalView key={p.id} petal={p} onDone={handleDone} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  petal: { position: 'absolute', top: 0 },
});
