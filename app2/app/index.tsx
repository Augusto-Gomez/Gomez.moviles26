import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PantallaInicio from './pantallaInicio';
import PantallaDetalle from './pantallaDetalle';
import PantallaContacto from './pantallaContacto'; // 👈 El nuevo archivo que crearemos

const Stack = createNativeStackNavigator();

export default function Index() {
    return (
        <Stack.Navigator initialRouteName="Inicio">
            <Stack.Screen name="Inicio" component={PantallaInicio} options={{ title: 'Inicio' }} />
            <Stack.Screen name="Detalle" component={PantallaDetalle} options={{ title: 'Detalle de la Película' }} />
            <Stack.Screen name="Contacto" component={PantallaContacto} options={{ title: 'Contacto' }} />
        </Stack.Navigator>
    );
}