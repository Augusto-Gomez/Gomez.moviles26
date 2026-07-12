import { Link } from "expo-router";
import { Text, View } from "react-native";
export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Augusto</Text>
      <Link href="/saludo">ºIr a saludo</Link>
      <Link href="/perfil">ºir a datos</Link>
    </View>
  );
}
