import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/src/hooks/use-color-scheme";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnalyticsContext } from "../core/analytics/AnalyticsContext";
import { analytics } from "../core/analytics/analyticsInstance";
import { makeServer } from "../mocks/server";

export const unstable_settings = {
  anchor: "index",
};

const queryClient = new QueryClient();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  makeServer();

  return (
    <AnalyticsContext.Provider value={analytics}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaView style={{ flex: 1 }}>
          <ThemeProvider
            value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
          >
            <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen
                name="modal"
                options={{ presentation: "modal", title: "Modal" }}
              />
            </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </SafeAreaView>
      </QueryClientProvider>
    </AnalyticsContext.Provider>
  );
}
