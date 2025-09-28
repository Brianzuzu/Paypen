import { useFonts } from "expo-font";
import { Stack } from "expo-router";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    IrishGrover: require("../assets/fonts/IrishGrover-Regular.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="SignUp" options={{ headerShown: false }} />
      <Stack.Screen name="CreatorsView" options={{ headerShown: false }} />
      <Stack.Screen name="ClientsView" options={{ headerShown: false }} />
      <Stack.Screen name="Confirm" options={{ headerShown: false }} />
    </Stack>
  );
}
