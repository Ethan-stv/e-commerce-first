import { AuthLoadingWrapper } from "@/components/states/auth-loading-wrapper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Slot, SplashScreen } from "expo-router";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../i18n/config";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    "IntegralCF-Bold": require("../assets/fonts/Fontspring-DEMO-integralcf-bold.otf"),
    "IntegralCF-Regular": require("../assets/fonts/Fontspring-DEMO-integralcf-regular.otf"),
    "IntegralCF-Medium": require("../assets/fonts/Fontspring-DEMO-integralcf-medium.otf"),
    "Satoshi-Regular": require("../assets/fonts/satoshi/Satoshi-Regular.otf"),
    "Satoshi-Bold": require("../assets/fonts/satoshi/Satoshi-Bold.otf"),
    "Satoshi-Medium": require("../assets/fonts/satoshi/Satoshi-Medium.otf"),
    "Satoshi-Black": require("../assets/fonts/satoshi/Satoshi-Black.otf"),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar hidden={true} />
      <QueryClientProvider client={queryClient}>
        <AuthLoadingWrapper>
          <Slot />
        </AuthLoadingWrapper>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
