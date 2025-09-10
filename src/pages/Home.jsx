import Banner from "../components/Banner";
import BarraFiltros from "../components/BarraFiltros";
import BloqueHero from "../components/BloqueHero";
import InputCunponDescuento from "../components/InputCupondescuento";
import Footer from "../components/Footer";
import ListaProductos from "../components/ListaProductos";

function Home() {
  return (
    <div className="bg-[url('https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg')] bg-center h-full w-full">
      <Banner></Banner>
      <BarraFiltros></BarraFiltros>
      
        <InputCunponDescuento></InputCunponDescuento>
        <ListaProductos></ListaProductos>
    
      <BloqueHero></BloqueHero>
      <Footer></Footer>
    </div>
  );
}

export default Home;
