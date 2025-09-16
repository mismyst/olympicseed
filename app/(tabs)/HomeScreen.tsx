import { useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function HomeScreen() {
  const { isSignedIn, signOut } = useAuth();
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome {isSignedIn ? "User ✅" : "Guest ❌"}</Text>
      {isSignedIn && (
        <Button
          title="Logout"
          onPress={async () => {
            await signOut();
            router.replace("/");
          }}
        />
      )}
    </View>
  );
}