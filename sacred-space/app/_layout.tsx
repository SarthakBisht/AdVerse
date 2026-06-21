import { useEffect } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useStore } from '@/state/store';

function RootNavigator() {
  const router = useRouter();
  const segments = useSegments();
  const { faith, hasHydrated } = useStore((s) => ({
    faith: s.faith,
    hasHydrated: s.hasHydrated,
  }));

  useEffect(() => {
    if (!hasHydrated) return;

    const inOnboarding = segments[0] === 'onboarding';

    if (!faith && !inOnboarding) {
      router.replace('/onboarding');
    } else if (faith && inOnboarding) {
      router.replace('/(tabs)/shrine');
    }
  }, [faith, hasHydrated, segments]);

  if (!hasHydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1a0a00', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color="#E8710A" size="large" />
      </View>
    );
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
    </GestureHandlerRootView>
  );
}
