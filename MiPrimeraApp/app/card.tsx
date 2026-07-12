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
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        margin: 10,
      }}
    >
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={{ width: 80, height: 80 }}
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