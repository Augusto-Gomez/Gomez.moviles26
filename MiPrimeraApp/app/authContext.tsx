import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AuthContextType {
  usuarioLogueado: boolean;
  cargando: boolean;
  iniciarSesion: (email: string) => Promise<void>;
  cerrarSesion: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuarioLogueado, setUsuarioLogueado] = useState<boolean>(false);
  const [cargando, setCargando] = useState<boolean>(true); // Evita parpadeos mientras lee el disco

  // Al arrancar, verifica si ya había una sesión guardada
  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const sesion = await AsyncStorage.getItem("@user_session");
        if (sesion !== null) {
          setUsuarioLogueado(true);
        }
      } catch (e) {
        console.error("Error leyendo la sesión", e);
      } finally {
        setCargando(false);
      }
    };
    verificarSesion();
  }, []);

  const iniciarSesion = async (email: string) => {
    try {
      await AsyncStorage.setItem("@user_session", email);
      setUsuarioLogueado(true);
    } catch (e) {
      console.error("Error al guardar la sesión", e);
    }
  };

  const cerrarSesion = async () => {
    try {
      await AsyncStorage.removeItem("@user_session");
      setUsuarioLogueado(false);
    } catch (e) {
      console.error("Error al borrar la sesión", e);
    }
  };

  return (
    <AuthContext.Provider value={{ usuarioLogueado, cargando, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}