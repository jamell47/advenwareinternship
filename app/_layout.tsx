import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SplashScreen } from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { View, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { colors } from '../src/api/config';
import { getOnboardingStorage } from '../src/storage/onboarding';
import { InternshipAuthProvider, useInternshipAuth } from '../src/context/InternshipAuthContext';
import { useRouter } from 'expo-router';

SplashScreen.preventAutoHideAsync().catch(() => {});

function RootLayoutContent() {
  const [isReady, setIsReady] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const { isAuthenticated, isLoading, refreshUser } = useInternshipAuth();
  const router = useRouter();

  const [fontsLoaded] = useFonts({});

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 0));
        const storage = await getOnboardingStorage();
        setHasSeenOnboarding(storage.hasSeenOnboarding);
        await refreshUser();
      } catch (error) {
        console.warn('[root] prepare error', error);
      } finally {
        setIsReady(true);
      }
    }
    prepare();
  }, []);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [isReady]);

  if (!isReady || isLoading) {
    return <View style={styles.splash} />;
  }

  if (isAuthenticated) {
    return (
      <GestureHandlerRootView style={styles.gestureRoot}>
        <StatusBar style="dark" translucent={false} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'slide_from_right' }}>
          <Stack.Screen name="(main)" />
        </Stack>
      </GestureHandlerRootView>
    );
  }

  if (hasSeenOnboarding) {
    return (
      <GestureHandlerRootView style={styles.gestureRoot}>
        <StatusBar style="dark" translucent={false} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'slide_from_right' }}>
          <Stack.Screen name="(auth)" />
        </Stack>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={styles.gestureRoot}>
      <StatusBar style="dark" translucent={false} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="post-onboarding" />
      </Stack>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <InternshipAuthProvider>
      <RootLayoutContent />
    </InternshipAuthProvider>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: colors.background },
  gestureRoot: { flex: 1, backgroundColor: colors.background },
});
