import { Redirect } from 'expo-router';
import { useStore } from '@/state/store';

export default function Index() {
  const faith = useStore((s) => s.faith);
  if (faith) return <Redirect href="/(tabs)/shrine" />;
  return <Redirect href="/onboarding" />;
}
