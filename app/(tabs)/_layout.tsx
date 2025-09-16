import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";

const PUBLISHABLE_KEY =
  "pk_test_b3B0aW1hbC1tYXJ0ZW4tNTAuY2xlcmsuYWNjb3VudHMuZGV2JA";

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={PUBLISHABLE_KEY}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <Stack
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
          animation: "none",
          presentation: "card",
        }}
      >
        {/* The screens must match your file names in /app folder */}
        <Stack.Screen name="index" />       {/* app/index.tsx */}
        
        <Stack.Screen name="SignupScreen" />      {/* app/signup.tsx */}
        <Stack.Screen name="HomeScreen" />        {/* app/home.tsx */}
      </Stack>
    </ClerkProvider>
  );
}