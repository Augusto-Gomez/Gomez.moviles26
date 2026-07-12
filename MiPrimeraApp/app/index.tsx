import { Link } from "expo-router";
import { Text, View, Button, TextInput, Alert } from "react-native";
import React, { useContext, useState } from "react";
import { TemaContext } from './temaContext';
import { AuthContext } from './authContext';

export default function Index() {
  const contexto = useContext(TemaContext);
  const authCtx = useContext(AuthContext);

  const [esLogin, setEsLogin] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  if (!contexto || !authCtx) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Cargando aplicación...</Text>
      </View>
    );
  }

  const { tema, alternarTema } = contexto;
  const { usuarioLogueado, cargando, iniciarSesion, cerrarSesion } = authCtx;

  const esClaro = tema === 'claro';
  const colorFondo = esClaro ? '#fff' : '#333';
  const colorTexto = esClaro ? '#000' : '#fff';
  const colorPlaceholder = esClaro ? '#666' : '#aaa';

  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colorFondo }}>
        <Text style={{ color: colorTexto }}>Comprobando sesión...</Text>
      </View>
    );
  }

  const manejarEnvio = () => {

    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Todos los campos son obligatorios.");
      return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      Alert.alert("Error", "Por favor, ingresa un correo electrónico válido.");
      return;
    }

    iniciarSesion(email);
    Alert.alert(esLogin ? "¡Bienvenido de nuevo!" : "¡Registro exitoso!");
  };

  if (!usuarioLogueado) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colorFondo, padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20, color: colorTexto }}>
          {esLogin ? "Iniciar Sesión" : "Crear Cuenta"}
        </Text>

        <TextInput
          placeholder="Correo electrónico"
          placeholderTextColor={colorPlaceholder}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={{ width: "85%", height: 45, borderWidth: 1, borderColor: colorTexto, borderRadius: 8, paddingHorizontal: 10, marginBottom: 15, color: colorTexto }}
        />

        <TextInput
          placeholder="Contraseña"
          placeholderTextColor={colorPlaceholder}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{ width: "85%", height: 45, borderWidth: 1, borderColor: colorTexto, borderRadius: 8, paddingHorizontal: 10, marginBottom: 20, color: colorTexto }}
        />

        <View style={{ width: "85%", gap: 10 }}>
          <Button title={esLogin ? "Ingresar" : "Registrarse"} onPress={manejarEnvio} color="#426886" />
          <Button 
            title={esLogin ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"} 
            onPress={() => setEsLogin(!esLogin)} 
            color="#888" 
          />
        </View>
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
      <Text style={{ color: colorTexto }}>Augusto</Text>
      <Link href="/saludo">Ir a saludo/cards</Link>
      <Link href="/perfil">Ir a datos</Link>
      <Link href="/cajas">Ir a cajas</Link>
      <Link href="/formulario">Ir a formulario</Link>

      <Text style={{ color: colorTexto, marginTop: 15 }}>Tema actual: {tema}</Text>
      <Button title="Cambiar tema" onPress={alternarTema} color={"#426886"} />

      <View style={{ marginTop: 20 }}>
        <Button title="Cerrar Sesión" onPress={cerrarSesion} color="#d9534f" />
      </View>
    </View>
  );
}