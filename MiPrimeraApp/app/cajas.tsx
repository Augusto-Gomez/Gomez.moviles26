import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function Cajas() {
    const [activo, setActivo] = useState(false);
    return(
        
        <View style={styles.container}>
           <TouchableOpacity 
                onPress={() => setActivo(!activo)} 
                style={[styles.caja1, activo ? styles.activo : styles.inactivo]}
            >
                <Text style={styles.texto}>
                    {activo ? "Activo" : "Tócame"}
                </Text>
            </TouchableOpacity>
            <View style={styles.caja2}>

            </View>
            <View style={styles.caja3}>

            </View>
         </View>

    );
}
const styles=StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        flexDirection: 'row',
        justifyContent:'space-around',
        alignItems: 'center',
    },
    texto: {
        fontSize: 24,
    },
    activo: {
        backgroundColor: 'green',
    },
    inactivo: {
        backgroundColor:'gray',
    },
    caja1: {
        width: 100,
        height: 100,
    },
    caja2: {
        width: 100,
        height: 100,
        backgroundColor: 'blue',
    },
    caja3: {
        width: 100,
        height: 100,
        backgroundColor: 'yellow',
    },
})