import { Link } from "expo-router";
import { Text, View } from "react-native";
import Card from "./card";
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
      <Link href="/saludo">Ir a saludo</Link>
      <Link href="/perfil">Ir a datos</Link>
      <Link href="/cajas">ir a cajas</Link>

      <Card titulo="Tarjeta Nº 1">
        Tarjeta 1
      </Card>

      <Card titulo="Tarjeta Nº 2">
        Tarjeta 2
      </Card>

      <Card titulo="Tarjeta Nº 3">
        Tarjeta 3
      </Card>
    </View>
  );
}
