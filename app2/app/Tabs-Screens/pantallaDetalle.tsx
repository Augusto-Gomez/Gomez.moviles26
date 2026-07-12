import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PantallaDetalle({ route, navigation }: { route: any, navigation: any }) {
    const { datos } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Detalles de la Película</Text>
            
            <View style={styles.infoCard}>
                <Text style={styles.texto}><Text style={styles.negrita}>Título:</Text> {datos.titulo}</Text>
                <Text style={styles.texto}><Text style={styles.negrita}>Año:</Text> {datos.anio}</Text>
                <Text style={styles.texto}><Text style={styles.negrita}>Género:</Text> {datos.genero}</Text>
            </View>

            <Button title="Volver" onPress={() => navigation.goBack()} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    infoCard: { backgroundColor: '#f0f0f0', padding: 20, borderRadius: 10, marginBottom: 20, width: '80%' },
    texto: { fontSize: 18, marginVertical: 5 },
    negrita: { fontWeight: 'bold' }
});