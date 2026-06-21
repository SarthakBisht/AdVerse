import { useRouter } from 'expo-router';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { FAITHS } from '@/data/faiths';
import { useStore } from '@/state/store';
import { FaithId, faithThemes } from '@/theme';

export default function SelectFaith() {
  const router = useRouter();
  const selectFaith = useStore((s) => s.selectFaith);

  const handleSelect = async (id: FaithId) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    selectFaith(id);
    router.replace('/(tabs)/shrine');
  };

  return (
    <LinearGradient colors={['#0f0015', '#001a0a', '#1a0a00']} style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Choose Your Faith</Text>
        <Text style={styles.subtitle}>
          Your shrine will be prepared according to your tradition.
          You can change this at any time in Settings.
        </Text>

        {FAITHS.map((faith) => {
          const theme = faithThemes[faith.id];
          return (
            <Pressable
              key={faith.id}
              onPress={() => handleSelect(faith.id)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.primary,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={styles.cardEmoji}>{faith.emoji}</Text>
              <View style={styles.cardInfo}>
                <Text style={[styles.cardName, { color: theme.text }]}>{faith.name}</Text>
                <Text style={[styles.cardTagline, { color: theme.subtext }]} numberOfLines={2}>
                  {faith.tagline}
                </Text>
              </View>
              <Text style={[styles.arrow, { color: theme.primary }]}>›</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 24, paddingTop: 60, gap: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFF8E7', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#9a8060', lineHeight: 20, marginBottom: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 14,
  },
  cardEmoji: { fontSize: 36 },
  cardInfo: { flex: 1, gap: 3 },
  cardName: { fontSize: 18, fontWeight: '700' },
  cardTagline: { fontSize: 12, lineHeight: 16 },
  arrow: { fontSize: 24 },
});
