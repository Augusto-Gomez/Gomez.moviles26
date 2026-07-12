import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PantallaContacto({ navigation }: { navigation: any }) {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Información de Contacto</Text>
            
            <Text style={styles.texto}>Email: soporte@apppeliculas.com</Text>
            <Text style={styles.texto}>Teléfono: +54 11 1234-5678</Text>
            <Text style={styles.texto}>Dirección: Buenos Aires, Argentina</Text>

            <View style={styles.buttonContainer}>
                <Button title="Volver al Inicio" onPress={() => navigation.navigate('Inicio')} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    texto: { fontSize: 16, marginVertical: 8 },
    buttonContainer: { marginTop: 30 }
});