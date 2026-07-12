import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PantallaInicio({ navigation }: { navigation: any }) {
    const peliculaInfo = {
        titulo: "Interstellar",
        anio: 2014,
        genero: "Ciencia ficción"
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Bienvenido a AppPeliculas</Text>
            
            <View style={styles.buttonContainer}>
                <Button
                    title="Ir a Detalle"
                    onPress={() => navigation.navigate('Detalle', { datos: peliculaInfo })}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Ir a Contacto"
                    onPress={() => navigation.navigate('Contacto')}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
    buttonContainer: { marginVertical: 10, width: '60%' }
});