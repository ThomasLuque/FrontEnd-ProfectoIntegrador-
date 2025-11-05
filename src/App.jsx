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
import GestionProductos from "./pages/admin/GestionProductos";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Carrito from "./pages/Carrito";

import QuienesSomos from "./pages/QuienesSomos";
import { ToastContainer } from "react-toastify";
import LoginAdmin from "./pages/admin/LoginAdmin";

function App() {


  
  return <>
   
   
  <Routes>
    <Route path="/login" element={<Login/>}></Route>
    <Route path="/register" element={<Registro/>}></Route>
  
    <Route path='/'element={<CabezeraDefault></CabezeraDefault>}>
      <Route index element={<Home></Home>}></Route>
      <Route path='/categorias' element={<Categorias></Categorias>}></Route>
      <Route path="/categoria/:id"  element={<DetalleCategoria></DetalleCategoria>}></Route>
      <Route path="/producto/:id" element={<DetalleProducto></DetalleProducto>}></Route>
      <Route path="/carrito" element={<Carrito/>}></Route>
      <Route path="/quienesSomos" element={<QuienesSomos/>}></Route>
    </Route>
      <Route path='/loginAdmin' element={<LoginAdmin/>}></Route>
      <Route path='/admin'element={<CabezeraPanelAdmin/>}>
        <Route index element={<Dashboard />}></Route>
        <Route path='gestionCategorias' element={<GestionCategorias/>}></Route>
        <Route path='gestionRoles' element={<GestionRoles/>}></Route>
        <Route path='gestionCupones' element={<GestionCupones/>}></Route>
        <Route path="gestionProductos" element={<GestionProductos/>}></Route>
    </Route>
  </Routes>
  <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
   </>; 
}

export default App;
