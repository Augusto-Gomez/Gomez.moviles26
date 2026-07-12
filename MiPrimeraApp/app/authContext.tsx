import React, { createContext, useState, ReactNode } from "react";

interface AuthContextType {
  usuarioLogueado: boolean;
  iniciarSesion: () => void;
  cerrarSesion: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuarioLogueado, setUsuarioLogueado] = useState<boolean>(false);

  const iniciarSesion = () => setUsuarioLogueado(true);
  const cerrarSesion = () => setUsuarioLogueado(false);

  return (
    <AuthContext.Provider value={{ usuarioLogueado, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}