import { Link } from "expo-router";
import { Text, View, Button } from "react-native";
import React, {useContext} from "react";
import { TemaProvider, TemaContext} from './temaContext';

export default function Index() {

  const contexto = useContext(TemaContext);

  if (!contexto) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
        }}
        >
        <Text>Cargando tema...</Text>
      </View>
    );
  }

  const { tema, alternarTema } = contexto;
  const esClaro = tema === 'claro';
  const colorFondo = esClaro ? '#fff' : '#333';

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colorFondo,
        }}
      >
        
        <Text>Augusto</Text>
        <Link href="/saludo">Ir a saludo/cards</Link>
        <Link href="/perfil">Ir a datos</Link>
        <Link href="/cajas">Ir a cajas</Link>
        <Link href="/formulario">Ir a formulario</Link>

        <Text>Tema actual: {tema}</Text>
        <Button title="Cambiar tema" onPress={alternarTema} color={"#426886"} />
      </View>
   );
}