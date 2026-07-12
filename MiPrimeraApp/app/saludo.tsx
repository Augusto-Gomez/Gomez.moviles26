
import { Text, View } from 'react-native';
import Card from './card';
export default function Saludo() {
    return (
        <View>
            <Text>Hola desde otra pantalla</Text>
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