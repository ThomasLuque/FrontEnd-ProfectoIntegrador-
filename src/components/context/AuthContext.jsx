import { createContext, useState } from "react";

// 1. Crear el contexto
const AuthContext = createContext(null);

// 2. Crear el proveedor
export const AuthProvider = ({ children }) => {
  const [cupon, setCupon] = useState(null);
  const [cantidadCarrito,setCantidadCarrito]=useState(JSON.parse(localStorage.getItem('carrito'))?.length || 0);
  return (
    <AuthContext.Provider value={{ cupon, setCupon,cantidadCarrito,setCantidadCarrito }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext