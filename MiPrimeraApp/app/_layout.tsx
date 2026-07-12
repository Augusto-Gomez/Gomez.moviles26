import { Stack } from "expo-router";
import { TemaProvider } from "./temaContext";
import { AuthProvider } from "./authContext";

export default function RootLayout() {
  return (
    <TemaProvider>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </AuthProvider>
    </TemaProvider>
  );
}