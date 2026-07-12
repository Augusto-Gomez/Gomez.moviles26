import { Link } from "expo-router";
import { Text, View, Button } from "react-native";
import React, {useContext} from "react";
import { TemaContext } from './temaContext';
import { AuthContext } from './authContext';

export default function Index() {

  const contexto = useContext(TemaContext);
  const authCtx = useContext(AuthContext);

  if (!contexto || !authCtx) {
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
  const { usuarioLogueado, iniciarSesion, cerrarSesion } = authCtx;


  const esClaro = tema === 'claro';
  const colorFondo = esClaro ? '#fff' : '#333';
  const colorTexto = esClaro ? '#000' : '#fff';

  if (!usuarioLogueado) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colorFondo }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 20, color: colorTexto }}>
          Pantalla de Login
        </Text>
        <Button title="Iniciar sesión" onPress={iniciarSesion} color="#00a0d1" />
      </View>
    );
  }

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

        <View style={{ marginTop: 15 }}>
          <Button title="Cerrar Sesión" onPress={cerrarSesion} color="#d9534f" />
        </View>
      </View>
   );
}