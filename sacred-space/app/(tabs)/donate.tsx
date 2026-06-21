import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useStore } from '@/state/store';
import { getFaithById } from '@/data/faiths';
import { ORGANIZATIONS, Organization } from '@/data/organizations';
import { faithThemes } from '@/theme';
import { DonationCard } from '@/components/donate/DonationCard';
import { DonateModal } from '@/components/donate/DonateModal';

export default function DonateTab() {
  const faith = useStore((s) => s.faith);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);

  if (!faith) return null;

  const faithData = getFaithById(faith);
  const theme = faithThemes[faith];
  const orgs = ORGANIZATIONS[faith] ?? [];

  return (
    <LinearGradient colors={theme.backdropGradient as [string, string]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.icon}>{faithData.emoji}</Text>
          <Text style={[styles.title, { color: theme.text }]}>Support Your Community</Text>
          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            100% of your donation goes directly to the selected organization.
            SacredSpace does not handle or retain any payment.
          </Text>
        </View>

        {orgs.map((org) => (
          <DonationCard
            key={org.id}
            org={org}
            theme={theme}
            onPress={setSelectedOrg}
          />
        ))}

        <Text style={[styles.footer, { color: theme.subtext }]}>
          All organizations listed are reputable and non-profit.
          Please verify on their official site before donating.
        </Text>
      </ScrollView>

      <DonateModal
        visible={selectedOrg !== null}
        org={selectedOrg}
        theme={theme}
        onClose={() => setSelectedOrg(null)}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 20, paddingTop: 56, gap: 4 },
  header: { gap: 6, marginBottom: 16 },
  icon: { fontSize: 40 },
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  footer: { fontSize: 11, textAlign: 'center', lineHeight: 16, marginTop: 12, opacity: 0.7 },
});
