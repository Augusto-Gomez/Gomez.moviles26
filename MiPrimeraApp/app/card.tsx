import { ReactNode } from 'react';
import { Alert, Button, Image, Text, View } from 'react-native';
interface CardProps {
  titulo: string;
  children: ReactNode;
}

export default function Card({ titulo, children }: CardProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        margin: 10,
      }}
    >
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={{ width: 60, height: 60 }}
      />

      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        {titulo}
      </Text>

      <Text>
        {children}
      </Text>

      <Button
        title="Ver más"
        onPress={() => Alert.alert("Información", titulo)}
      />
    </View>
  );
}