import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import Box from "@mui/material/Box";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { IconButton } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import PaginacionHome from "./PaginacionHome";
function ListaProductos({filtros}) {
  const {categoriaSeleccionada,filtro,busqueda}=filtros 
  const {cupon}=useAuth()
  const [productos, setProductos] = useState([]);
  const [paginaActual,setPaginaActual]=useState(1)
  const productosXPagina=8
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const navigate=useNavigate()
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/productos");
        console.log(response)
        setProductos(response.data);
        setLoading(false);
      } catch (err) {
        console.log(err)
        setError("Error al cargar los productos");
        setLoading(false);
        console.error("Error al cargar los productos:", err);
      }
    };

    fetchProductos();
  }, []);
  
  // Resetear la página cuando cambian los filtros.
  // Hacemos esto en un useEffect para evitar llamar setState durante el render.
  useEffect(() => {
    setPaginaActual(1);
  }, [categoriaSeleccionada, filtro, busqueda]);


  if (loading) {
    return (
      <div className="flex justify-center items-center p-10">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-4 text-center">{error}</div>;
  }
  function navegarADetalle(id){
    navigate(`/producto/${id}`)
  }

   function aplicarFiltros(productos) {
  
     let productosFiltrados = productos
    if (categoriaSeleccionada) {
      productosFiltrados = productosFiltrados.filter(
        (p) => p.idCategoria === categoriaSeleccionada
      );
    } 
    if( filtro) {
       if (filtro === "Mejor valorados") {
         productosFiltrados = productosFiltrados.filter((p) => p.valoracion >= 4.5)
        }else if (filtro === "Ofertas") {
        productosFiltrados = productosFiltrados.filter((p) => p.oferta === true)
      }
    }
    if (busqueda) {
      productosFiltrados = productosFiltrados.filter((p) =>
        p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );
  }
  
  
  return productosFiltrados;
}
const productosFiltrados=aplicarFiltros(productos)
const ultimoProductoIndex=paginaActual*productosXPagina
const primerProductoIndex=ultimoProductoIndex-productosXPagina
const productosActuales=productosFiltrados.slice(primerProductoIndex,ultimoProductoIndex)

return (
  <>
      <div id="listaProductos" className="flex justify-center ">
        <div className="m-2.5 sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productosActuales.length >=1?
            productosActuales.filter((p) => p.activo == true)
            .map((p) => (
              

              <Card
                key={p.id}
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  backgroundColor: "rgba(255, 255, 255, 0.7)",
                  border: p.oferta && cupon ?null:p.oferta?"3px solid green" : null,
                  maxWidth: 345,
                  margin: 2,
                  boxShadow: 3,
                  transition: "0.3s",
                  height: 600,
                  "&:hover": {
                    boxShadow: 6,
                    scale: 1.02,
                    backgroundColor: "white",
                  },
                }}
              >
                {p.oferta && cupon? null: 
                  p.oferta?
                  (
                  <div className="absolute -left-12 top-4 w-40 bg-green-600 text-white text-shadow-md  text-center transform -rotate-45 shadow-lg z-10">
                    OFERTA
                  </div>
                ):null}
                <Box sx={{ display: "flex", justifyContent: "end" }}>
                  <IconButton>
                    <FavoriteBorderIcon />
                  </IconButton>
                </Box>
                <div onClick={()=>{navegarADetalle(p.id)}}>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <CardMedia
                    component="img"
                    image={p.imagenPrincipal?.url}
                    alt={p.nombre}
                    sx={{
                      height: 300, // altura fija
                      objectFit: "contain", // recorta la imagen sin deformar
                      width: "100%", // asegura que llene el contenedor
                    }}
                  />
                </Box>
                  
                </div>
                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography gutterBottom variant="h5" component="div">
                      {p.nombre}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Rating
                        name="half-rating-read"
                        defaultValue={p.valoracion}
                        precision={0.5}
                        readOnly
                      />
                      <Typography>({p.valoracion})</Typography>
                    </Box>
                    <Typography fontSize={25}>
                      {cupon?
                        <div className="flex flex-col">
                          <div className="flex">
                            <div className="mr-2 text-gray-500 line-through ">
                              ${p.precio}
                            </div>
                            <div className=" text-green-700 ">
                              -{ cupon.porcentajeDescuento}%
                            </div>
                          </div>
                          <div>
                            $
                            {(
                              p.precio -
                              (p.precio * cupon.porcentajeDescuento) / 100
                            ).toFixed(2)}
                          </div>
                        </div>
                        :
                      p.oferta ? (
                        <div className="flex flex-col">
                          <div className="flex">
                            <div className="mr-2 text-gray-500 line-through ">
                              ${p.precio}
                            </div>
                            <div className=" text-green-700 ">
                              -{p.descuento}%
                            </div>
                          </div>
                          <div>
                            $
                            {(
                              p.precio -
                              (p.precio * p.descuento) / 100
                            ).toFixed(2)}
                          </div>
                        </div>
                      ) 
                      : // el 'else' de oferta sino exite oferta se pone solo el precio
                      (
                        <div>${p.precio}</div>
                      )}
                    </Typography>
                  </Box>

                  <Box
                    sx={{ mt: "auto", display: "flex", justifyContent: "end" }}
                  >
                    <Button
                      sx={{ color: "#66bb6a", border: "solid" }}
                      endIcon={<AddShoppingCartRoundedIcon />}
                    >
                      Comprar
                    </Button>
                  </Box>
                </CardContent>
              </Card>
              
            
            )):

            <div className="col-span-4 p-10">
              <div className="bg-white/80 text-green-900 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-2">No se encontraron productos</h3>
                <p className="text-sm">Intenta limpiar los filtros o probar otra búsqueda.</p>
              </div>
            </div>}
  
        </div>
      </div>

      <PaginacionHome totalProductos={productosFiltrados.length} productosXPagina={productosXPagina} setPaginaActual={setPaginaActual} paginaActual={paginaActual}/>
    </>
  );
}

export default ListaProductos;
