import React, { createContext, useState, ReactNode} from "react";
interface TemaContextType {
  tema: "claro" | "oscuro";
  alternarTema: () => void;
}
export const TemaContext = createContext<TemaContextType | undefined>(undefined);
export function TemaProvider({children}: { children: ReactNode }){
    const [tema, setTema] = useState<"claro" | "oscuro">("claro");
    const alternarTema = () =>{
        setTema(tema === "claro" ? "oscuro" : "claro");
    };
    
    return(

        <TemaContext.Provider value={{tema,alternarTema}}>
        {children}
        </TemaContext.Provider>
    );
}
