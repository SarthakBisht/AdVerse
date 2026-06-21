import { useRouter } from 'expo-router';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Welcome() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#1a0a00', '#0a0015', '#000d05']} style={styles.root}>
      <View style={styles.content}>
        <Text style={styles.logo}>🛕</Text>
        <Text style={styles.title}>SacredSpace</Text>
        <Text style={styles.subtitle}>
          Your personal virtual shrine.{'\n'}Wherever you are, your faith is with you.
        </Text>

        <View style={styles.features}>
          {[
            { emoji: '🙏', text: 'Virtual pooja room, tailored to your faith' },
            { emoji: '✨', text: 'Customize which deities & elements appear' },
            { emoji: '🔔', text: 'Ring bells, light diyas, offer flowers & more' },
            { emoji: '💛', text: 'Donate to trusted organizations in your tradition' },
          ].map((f) => (
            <View key={f.text} style={styles.feature}>
              <Text style={styles.featureEmoji}>{f.emoji}</Text>
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          ))}
        </View>

        <Pressable
          onPress={() => router.push('/onboarding/select-faith')}
          style={styles.cta}
        >
          <Text style={styles.ctaText}>Choose Your Faith  →</Text>
        </Pressable>

        <Text style={styles.note}>
          All traditions are welcomed with respect.
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    gap: 18,
  },
  logo: { fontSize: 72 },
  title: { fontSize: 36, fontWeight: '900', color: '#FFF8E7', letterSpacing: 1 },
  subtitle: {
    fontSize: 15,
    color: '#D4A96A',
    textAlign: 'center',
    lineHeight: 22,
  },
  features: { width: '100%', gap: 12, marginVertical: 8 },
  feature: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureEmoji: { fontSize: 22, width: 32 },
  featureText: { fontSize: 14, color: '#E0D4B8', flex: 1 },
  cta: {
    backgroundColor: '#E8710A',
    paddingHorizontal: 36,
    paddingVertical: 16,
    borderRadius: 32,
    marginTop: 8,
  },
  ctaText: { color: '#FFF', fontSize: 17, fontWeight: '700' },
  note: { fontSize: 11, color: '#7a6040', textAlign: 'center' },
});
