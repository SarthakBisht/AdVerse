import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const DHIKR = [
  { arabic: 'سُبْحَانَ اللَّهِ', transliteration: 'Subhanallah', meaning: 'Glory be to Allah', count: 33 },
  { arabic: 'الْحَمْدُ لِلَّهِ', transliteration: 'Alhamdulillah', meaning: 'Praise be to Allah', count: 33 },
  { arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest', count: 33 },
];

export function TasbihCounter() {
  const [dhikrIdx, setDhikrIdx] = useState(0);
  const [count, setCount] = useState(0);
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  const current = DHIKR[dhikrIdx];
  const target = current.count;

  const handleTap = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(0.88, { damping: 6 }, () => {
      scale.value = withSpring(1);
    });
    glow.value = withTiming(1, { duration: 100 }, () => {
      glow.value = withTiming(0, { duration: 400 });
    });

    setCount((c) => {
      if (c + 1 >= target) {
        const nextIdx = (dhikrIdx + 1) % DHIKR.length;
        setDhikrIdx(nextIdx);
        return 0;
      }
      return c + 1;
    });
  };

  const btnStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: glow.value * 0.6,
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.arabic}>{current.arabic}</Text>
      <Text style={styles.trans}>{current.transliteration}</Text>
      <Text style={styles.meaning}>{current.meaning}</Text>

      <Pressable onPress={handleTap} style={styles.pressable}>
        <Animated.View style={[styles.bead, btnStyle]}>
          <Text style={styles.countText}>{count}</Text>
          <Text style={styles.totalText}>/ {target}</Text>
        </Animated.View>
      </Pressable>

      <Text style={styles.hint}>Tap to count • {33 * 3 - count - dhikrIdx * 33} beads remaining</Text>

      <Pressable
        onPress={() => {
          setCount(0);
          setDhikrIdx(0);
        }}
        style={styles.reset}
      >
        <Text style={styles.resetText}>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 8, padding: 16 },
  arabic: { fontSize: 28, color: '#C5A028', fontWeight: '700', textAlign: 'center' },
  trans: { fontSize: 16, color: '#7EC8A0', fontWeight: '600' },
  meaning: { fontSize: 13, color: '#7EC8A0', opacity: 0.8 },
  pressable: { marginTop: 12 },
  bead: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#1B7A4A',
    borderWidth: 3,
    borderColor: '#C5A028',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C5A028',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 16,
    elevation: 8,
  },
  countText: { fontSize: 38, color: '#FFF', fontWeight: '800' },
  totalText: { fontSize: 13, color: '#7EC8A0' },
  hint: { fontSize: 11, color: '#7EC8A0', opacity: 0.7, textAlign: 'center' },
  reset: { marginTop: 8, padding: 8 },
  resetText: { color: '#C5A028', fontSize: 13 },
});
