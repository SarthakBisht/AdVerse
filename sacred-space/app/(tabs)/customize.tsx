import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useStore } from '@/state/store';
import { getFaithById } from '@/data/faiths';
import { faithThemes } from '@/theme';

export default function CustomizeTab() {
  const { faith, shrineConfig, addElement, removeElement, resetShrine } = useStore((s) => ({
    faith: s.faith,
    shrineConfig: s.shrineConfig,
    addElement: s.addElement,
    removeElement: s.removeElement,
    resetShrine: s.resetShrine,
  }));

  if (!faith) return null;

  const faithData = getFaithById(faith);
  const theme = faithThemes[faith];
  const config = shrineConfig[faith];
  const activeIds = new Set(config?.elementIds ?? faithData.defaultElementIds);

  const handleToggle = async (elementId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (activeIds.has(elementId)) {
      removeElement(faith, elementId);
    } else {
      addElement(faith, elementId);
    }
  };

  const handleReset = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    resetShrine(faith);
  };

  return (
    <LinearGradient colors={theme.backdropGradient as [string, string]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            {faithData.emoji} Customize Shrine
          </Text>
          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Choose which elements appear in your {faithData.name} shrine.
          </Text>
        </View>

        <View style={styles.grid}>
          {faithData.catalog.map((element) => {
            const active = activeIds.has(element.id);
            return (
              <Pressable
                key={element.id}
                onPress={() => handleToggle(element.id)}
                style={[
                  styles.card,
                  {
                    backgroundColor: active ? theme.primary + '33' : theme.card,
                    borderColor: active ? theme.accent : theme.primary + '66',
                  },
                ]}
              >
                <Text style={styles.emoji}>{element.emoji}</Text>
                <Text style={[styles.name, { color: theme.text }]}>{element.name}</Text>
                <Text style={[styles.blurb, { color: theme.subtext }]}>{element.blurb}</Text>
                <View style={[
                  styles.badge,
                  { backgroundColor: active ? theme.accent : 'transparent', borderColor: theme.primary }
                ]}>
                  <Text style={[styles.badgeText, { color: active ? '#000' : theme.subtext }]}>
                    {active ? '✓ Added' : '+ Add'}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={handleReset} style={[styles.resetBtn, { borderColor: theme.primary }]}>
          <Text style={[styles.resetText, { color: theme.subtext }]}>Reset to defaults</Text>
        </Pressable>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 20, paddingTop: 56, gap: 16 },
  header: { gap: 6 },
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 13, lineHeight: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  card: {
    width: '47%',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    gap: 4,
  },
  emoji: { fontSize: 32 },
  name: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
  blurb: { fontSize: 10, textAlign: 'center', lineHeight: 14, opacity: 0.8 },
  badge: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgeText: { fontSize: 11, fontWeight: '600' },
  resetBtn: {
    alignSelf: 'center',
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 28,
    marginTop: 8,
  },
  resetText: { fontSize: 13 },
});
