import Home from "./pages/Home";
import CabezeraDefault from "./layouts/CabezeraDefault";
import Categorias from './pages/Categorias'
import { Routes,Route,Link } from "react-router-dom";
import DetalleCategoria from "./pages/DetalleCategoria";
import DetalleProducto from "./pages/DetalleProducto";
import Dashboard from './pages/admin/Dashboard'
import CabezeraPanelAdmin from "./layouts/CabezeraPanelAdmin";
import GestionCategorias from "./pages/admin/GestionCategorias";
import GestionRoles from './pages/admin/GestionRoles'
import GestionCupones from "./pages/admin/GestionCuponDescuento";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import RecoverPassword from "./pages/RecoverPasword";
import { useEffect } from "react";
Routes
function App() {
  useEffect(() => {
    // Guardamos un token de prueba
    const tokenHardcodeado = "mi-token-de-prueba-123";
    localStorage.setItem("token", tokenHardcodeado);
  }, []);
  
  
  return <>
   
      
  <Routes>
    <Route path="/login" element={<Login/>}></Route>
    <Route path="/register" element={<Registro/>}></Route>
    <Route path='/recoverPassword' element={<RecoverPassword/>}></Route>
    <Route path='/'element={<CabezeraDefault></CabezeraDefault>}>
      <Route index element={<Home></Home>}></Route>
      <Route path='/categorias' element={<Categorias></Categorias>}></Route>
      <Route path="/categoria/:id"  element={<DetalleCategoria></DetalleCategoria>}></Route>
      <Route path="/producto/:id" element={<DetalleProducto></DetalleProducto>}></Route>
    </Route>
      <Route path='/admin'element={<CabezeraPanelAdmin/>}>
      <Route index element={<Dashboard />}></Route>
      <Route path='gestionCategorias' element={<GestionCategorias/>}></Route>
      <Route path='gestionRoles' element={<GestionRoles/>}></Route>
      <Route path='gestionCupones' element={<GestionCupones/>}></Route>
    </Route>
  </Routes>
   </>; 
}

export default App;
