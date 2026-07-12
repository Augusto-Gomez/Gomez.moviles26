import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import PantallaInicio from './Tabs-Screens/pantallaInicio';
import PantallaDetalle from './Tabs-Screens/pantallaDetalle';
import PantallaContacto from './Tabs-Screens/pantallaContacto';
import AcercaDe from './Drawer-Screens/AcercaDe';
import Salir from './Drawer-Screens/Salir';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>
        Pantalla de Login
      </Text>
      <Button title="Iniciar sesión" onPress={onLogin} color="#00a0d1" />
    </View>
  );
}

function NavegacionTabs() {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: false,
        tabBarActiveTintColor: '#00a0d1',
      }}
    >
      <Tab.Screen name="Inicio" component={PantallaInicio} options={{ title: 'Inicio' }} />
      <Tab.Screen name="Detalle" component={PantallaDetalle} options={{ title: 'Detalle' }} />
      <Tab.Screen name="Contacto" component={PantallaContacto} options={{ title: 'Contacto' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [autenticado, setAutenticado] = useState(false);

  return (
    <>
      {autenticado ? (
        <Drawer.Navigator 
          initialRouteName="RaizTabs"
          screenOptions={{
            headerTintColor: '#fff',
            headerStyle: { backgroundColor: '#00a0d1' },
            headerTitleAlign: 'center',
          }}
        >
          <Drawer.Screen 
            name="RaizTabs" 
            component={NavegacionTabs} 
            options={{ title: 'Inicio General' }} 
          />
          
          <Drawer.Screen name="Acerca de" component={AcercaDe} />
          
          <Drawer.Screen 
            name="Salir" 
            component={Salir}
            options={{ title: 'Salir' }}
            listeners={{
              drawerItemPress: (e) => {
                e.preventDefault();
                setAutenticado(false);
              }
            }}
          />

        </Drawer.Navigator>
      ) : (
        <LoginScreen onLogin={() => setAutenticado(true)} />
      )}
    </>
  );
}