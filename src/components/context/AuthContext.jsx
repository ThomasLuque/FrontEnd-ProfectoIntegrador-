import { createContext, useState } from "react";

// 1. Crear el contexto
const AuthContext = createContext(null);

// 2. Crear el proveedor
export const AuthProvider = ({ children }) => {
  const [cupon, setCupon] = useState(null);

  return (
    <AuthContext.Provider value={{ cupon, setCupon }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext