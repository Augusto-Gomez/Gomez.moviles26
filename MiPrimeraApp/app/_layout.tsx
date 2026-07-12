import { Stack } from "expo-router";
import { TemaProvider } from "./temaContext";

export default function RootLayout() {
  return(
    <TemaProvider>
      <Stack screenOptions={{ headerShown: false }} />;
    </TemaProvider>
  );
}
