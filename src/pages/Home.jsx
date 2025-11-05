import Banner from "../components/Banner";
import BarraFiltros from "../components/BarraFiltros";
import BloqueHero from "../components/BloqueHero";
import InputCunponDescuento from "../components/InputCupondescuento";
import Footer from "../components/Footer";
import ListaProductos from "../components/ListaProductos";
import { useState } from "react";
function Home() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(false);//almacena la categoria seleccionada en el filtro
  const [filtro, setFiltro] = useState(null);//almacena el filtro seleccionado en el filtro(mejor valorado,ofertas)
  const [busqueda, setBusqueda] = useState("");//almacena la busqueda realizada en el filtro
  return (
    <div className=" bg-[url('https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg')] bg-center h-full w-full">
      <Banner></Banner>
      <BarraFiltros filtros={{setBusqueda,setCategoriaSeleccionada,setFiltro}}></BarraFiltros>
      
        <InputCunponDescuento></InputCunponDescuento>
        <ListaProductos filtros={{categoriaSeleccionada,filtro,busqueda}}></ListaProductos>
      <BloqueHero></BloqueHero>
    
      
    </div>
  );
}

export default Home;
