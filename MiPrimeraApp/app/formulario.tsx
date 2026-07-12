import { useState } from 'react';
import { Text, TextInput, View } from "react-native";
export default function Formulario() {
    const [nombre, setNombre]=useState("");
    const [contrasena, setContrasena] = useState("");
    return(
        <View style={{padding: 20}}>
            <Text>
                Ingrese su nombre aqui
            </Text>
            <TextInput style={{
                borderWidth: 1,
                padding: 8,
                marginTop: 10,
            }}
            placeholder='Escribi aqui'
            value={nombre}
            onChangeText={setNombre}
            ></TextInput>
            <Text>
                Ingrese su contraseña aqui
            </Text>
            <TextInput style={{
                borderWidth: 1,
                padding: 8,
                marginTop: 10,
            }}
                placeholder="Ingresá tu contraseña"
                value={contrasena}
                onChangeText={setContrasena}
                secureTextEntry={true} 
            ></TextInput>
            {nombre !== "" && contrasena !== "" && (
                <Text>
                    ¡Bienvenido, {nombre}!
                </Text> 
            )}
        </View>
    );
}