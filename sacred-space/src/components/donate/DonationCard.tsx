import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Organization } from '@/data/organizations';
import { FaithTheme } from '@/theme';

interface Props {
  org: Organization;
  theme: FaithTheme;
  onPress: (org: Organization) => void;
}

export function DonationCard({ org, theme, onPress }: Props) {
  return (
    <Pressable onPress={() => onPress(org)} style={({ pressed }) => [
      styles.card,
      { backgroundColor: theme.card, borderColor: theme.primary, opacity: pressed ? 0.85 : 1 },
    ]}>
      <Text style={styles.logo}>{org.logoEmoji}</Text>
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]}>{org.name}</Text>
        <Text style={[styles.cause, { color: theme.accent }]}>{org.cause}</Text>
        <Text style={[styles.desc, { color: theme.subtext }]}>{org.description}</Text>
      </View>
      <Text style={[styles.arrow, { color: theme.primary }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    marginBottom: 12,
  },
  logo: { fontSize: 32 },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 14, fontWeight: '700' },
  cause: { fontSize: 11, fontWeight: '600' },
  desc: { fontSize: 11, lineHeight: 16 },
  arrow: { fontSize: 24, fontWeight: '300' },
});
