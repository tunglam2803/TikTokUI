import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import BottomTabs from "./navigation/BottomTabs";

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={MyTheme}>
        <StatusBar style="light" />
        <BottomTabs />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

/**
 * Custom Theme giống TikTok (dark mode)
 */
const MyTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#000",
    card: "#000",
    text: "#fff",
    border: "#111",
  },
};
