import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import {
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
  PlayfairDisplay_700Bold_Italic,
} from "@expo-google-fonts/playfair-display";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BookmarksProvider } from "@/features/bookmarks/bookmarks-provider";
import { colors } from "@/theme/tokens";

export default function RootLayout() {
  const [, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
    PlayfairDisplay_700Bold_Italic,
  });

  if (fontError) throw fontError;

  return (
    <SafeAreaProvider>
      <BookmarksProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            animation: "fade",
            contentStyle: { backgroundColor: colors.parchment },
            headerShown: false,
          }}
        />
      </BookmarksProvider>
    </SafeAreaProvider>
  );
}
