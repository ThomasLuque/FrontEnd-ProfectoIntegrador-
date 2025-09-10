import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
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
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function ListaProductos() {
  const {cupon}=useAuth()
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate=useNavigate()
  useEffect(() => {
    const fetchCategorias = async () => {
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

    fetchCategorias();
  }, []);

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

  return (
    <>
      <div className="flex justify-center ">
        <div className="m-2.5 sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productos
            .filter((p) => p.activo == true)
            .map((p) => (
              <div onClick={()=>navegarADetalle(p.id)}>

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
                  <div className="absolute -left-10 top-4 w-40 bg-green-600 text-white text-shadow-md  text-center transform -rotate-45 shadow-lg z-10">
                    OFERTA
                  </div>
                ):null}
                <Box sx={{ display: "flex", justifyContent: "end" }}>
                  <IconButton>
                    <FavoriteBorderIcon />
                  </IconButton>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <CardMedia
                    component="img"
                    image={p.imagenUrl}
                    alt={p.nombre}
                    sx={{
                      height: 300, // altura fija
                      objectFit: "contain", // recorta la imagen sin deformar
                      width: "100%", // asegura que llene el contenedor
                    }}
                  />
                </Box>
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
              </div>
            
            ))}
        </div>
      </div>
    </>
  );
}

export default ListaProductos;
