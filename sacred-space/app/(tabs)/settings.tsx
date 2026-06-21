import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useStore } from '@/state/store';
import { getFaithById, FAITHS } from '@/data/faiths';
import { faithThemes, FaithId } from '@/theme';

export default function SettingsTab() {
  const router = useRouter();
  const { faith, settings, setSetting, selectFaith } = useStore((s) => ({
    faith: s.faith,
    settings: s.settings,
    setSetting: s.setSetting,
    selectFaith: s.selectFaith,
  }));

  const theme = faith ? faithThemes[faith] : faithThemes.hindu;
  const faithData = faith ? getFaithById(faith) : null;

  const handleChangeFaith = async (id: FaithId) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    selectFaith(id);
  };

  return (
    <LinearGradient colors={theme.backdropGradient as [string, string]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>

        {/* Current faith */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.accent }]}>Your Faith</Text>
          {faithData && (
            <Text style={[styles.currentFaith, { color: theme.text }]}>
              {faithData.emoji} {faithData.name}
            </Text>
          )}
          <Text style={[styles.sectionSub, { color: theme.subtext }]}>Change faith:</Text>
          <View style={styles.faithGrid}>
            {FAITHS.map((f) => (
              <Pressable
                key={f.id}
                onPress={() => handleChangeFaith(f.id)}
                style={[
                  styles.faithPill,
                  {
                    backgroundColor: faith === f.id ? faithThemes[f.id].primary : 'transparent',
                    borderColor: faithThemes[f.id].primary,
                  },
                ]}
              >
                <Text style={{ fontSize: 18 }}>{f.emoji}</Text>
                <Text
                  style={[
                    styles.faithPillText,
                    { color: faith === f.id ? '#FFF' : theme.subtext },
                  ]}
                >
                  {f.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Audio & Reminders */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.accent }]}>Experience</Text>

          <View style={styles.row}>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowLabel, { color: theme.text }]}>Ambient Audio</Text>
              <Text style={[styles.rowSub, { color: theme.subtext }]}>
                {faithData?.ambientLabel ?? 'Music'} plays in the background
              </Text>
            </View>
            <Switch
              value={settings.ambientAudio}
              onValueChange={(v) => setSetting('ambientAudio', v)}
              trackColor={{ true: theme.primary, false: theme.card }}
              thumbColor={settings.ambientAudio ? theme.accent : '#888'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.primary + '30' }]} />

          <View style={styles.row}>
            <View style={styles.rowInfo}>
              <Text style={[styles.rowLabel, { color: theme.text }]}>Daily Reminders</Text>
              <Text style={[styles.rowSub, { color: theme.subtext }]}>
                Gentle nudge for your daily practice
              </Text>
            </View>
            <Switch
              value={settings.reminders}
              onValueChange={(v) => setSetting('reminders', v)}
              trackColor={{ true: theme.primary, false: theme.card }}
              thumbColor={settings.reminders ? theme.accent : '#888'}
            />
          </View>
        </View>

        {/* About */}
        <View style={[styles.section, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.accent }]}>About</Text>
          <Text style={[styles.about, { color: theme.subtext }]}>
            SacredSpace is a personal virtual shrine app built with respect for all
            faith traditions. No data is collected or stored outside your device.
            {'\n\n'}
            Donations link directly to each organization's official website.
            SacredSpace does not process or retain any payment information.
            {'\n\n'}
            Version 1.0.0 — made with 🙏
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 20, paddingTop: 56, gap: 14 },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 4 },
  section: { borderRadius: 20, padding: 16, gap: 10 },
  sectionTitle: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  currentFaith: { fontSize: 18, fontWeight: '700' },
  sectionSub: { fontSize: 12, marginTop: 4 },
  faithGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  faithPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  faithPillText: { fontSize: 12, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  rowInfo: { flex: 1, gap: 2 },
  rowLabel: { fontSize: 14, fontWeight: '600' },
  rowSub: { fontSize: 11 },
  divider: { height: 1, marginVertical: 4 },
  about: { fontSize: 12, lineHeight: 18 },
});
