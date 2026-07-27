import { Colors } from "@/constants/Tokens";
import { useAuth } from "@/hooks/useAuth";
import { client } from "@/lib/appwrite";
import { queryClient } from "@/lib/queryClient";
import { asyncStoragePersister } from "@/lib/queryPersister";
import { useOnboardingStore } from "@/store/onboardingStore";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const { user, isCheckingAuth, checkAuth } = useAuth();

  const hasOnboarded = useOnboardingStore((s) => s.hasOnboarded);
  const isCheckingOnboarding = useOnboardingStore(
    (s) => s.isCheckingOnboarding,
  );
  const checkOnboarding = useOnboardingStore((s) => s.checkOnboarding);

  useEffect(() => {
    void checkAuth();
    void checkOnboarding();
    // run once on boot
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isBooting = isCheckingAuth || isCheckingOnboarding;

  useEffect(() => {
    if ((loaded || error) && !isBooting) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error, isBooting]);

  useEffect(() => {
    void client.ping();
  }, []);

  if ((!loaded && !error) || isBooting) return null;

  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: Colors.gray[25],
        },
      }}
    >
      <Stack.Protected guard={!hasOnboarded}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={hasOnboarded && !user}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>

      {/*<Stack.Protected guard={hasOnboarded && !!user}>*/}
      <Stack.Protected guard={true}>
        <Stack.Screen name="(location)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister: asyncStoragePersister }}
    >
      <RootLayoutNav />
    </PersistQueryClientProvider>
  );
}
