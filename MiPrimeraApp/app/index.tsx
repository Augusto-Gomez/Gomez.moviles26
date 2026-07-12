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
      <Link href="/saludo">Ir a saludo/cards</Link>
      <Link href="/perfil">Ir a datos</Link>
      <Link href="/cajas">Ir a cajas</Link>
      <Link href="/formulario">Ir a formulario</Link>
    </View>
  );
}
