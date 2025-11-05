import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { Rating, Box,Typography } from "@mui/material";
import { ShoppingCart,Check,X,CircleX,CirclePlus } from "lucide-react";
import useAuth from "../hooks/useAuth";
import * as toast from '../utils/toast';
const DetalleProducto = () => {
  const [imagePreview,setImagePrview]=useState(null)
  const [quantity, setQuantity] = useState(1);
  const [producto, setProducto] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  let carrito=JSON.parse(localStorage.getItem('carrito'))||[]

  useEffect(() => {
    getProductDetail();
  }, [])
  
const {cupon,setCantidadCarrito}=useAuth()
const agregarAlCarrito = () => {
    const existenciaProductoEnCarrito = carrito.some(item => item.id === producto?.id);
    if (existenciaProductoEnCarrito) {
     const productoEnCarrito= carrito.find(item => item.id === producto?.id);
     productoEnCarrito.cantidad += quantity;
     localStorage.setItem('carrito', JSON.stringify(carrito))
    toast.success("Producto agregado al carrito")
     return
    }
    carrito.push({ ...producto , cantidad: quantity });
    localStorage.setItem('carrito', JSON.stringify(carrito))
    setCantidadCarrito(carrito.length);
    toast.success("Producto agregado al carrito")
  }
  function cambioImagen(url){
    setImagePrview(url)
  }
  const getProductDetail = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`/producto/${id}`);
      
      if( response.status === 200){
        setProducto(response.data);
        setImagePrview(response.data.imagenPrincipal?.url)
        console.log(response.data,'producto'); 
      } else {
        setError(response.message || 'Error al cargar el producto');
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setError(error.message);
      console.error('Error al obtener producto:', error);
    }

  }
  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

 

  return (
    <>
    <div className=" pt-30 pb-30 bg-[url('https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg')] bg-center h-full w-full min-h-screen">
      <style>
  {`
    :root {
      --primary-color: #3FA16C;
      --secondary-color: #E8F5EC;
      --background-color: #FFFFFF;
      --text-primary: #2E5136;
      --text-secondary: #4F755A;
      --accent-color: #61C190;
    }
    .main-image {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
                  0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }
    .thumbnail:hover,
    .thumbnail.active {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
  `}
</style>



      <div className=" bg-white  min-h-screen container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Sección de imágenes */}
          <div className="flex flex-col">
            <div className="flex flex-col items-center">
              <div className="main-image w-full max-w-md bg-white rounded-lg overflow-hidden mb-4">
              <button
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--primary-color)] mb-2 flex items-center"
                onClick={() => navigate("/")}
              >
                
                Volver a productos
              </button>
              <div className="h-120">
                <img
                  alt="Producto Principal"
                  className="w-full h-full object-cover"
                  src={imagePreview || producto?.imagenPrincipal?.url}
                  
                />

              </div>
              </div>
              {/*  ENDPOINT PARA GRUPO DE IMAGENES */}
              <div className="flex space-x-2">
                <button
                    className={`thumbnail w-20 h-20 rounded-md overflow-hidden transition duration-200 `}
                    onClick={() => cambioImagen(producto?.imagenPrincipal?.url)}
                  >
                    <img
                      alt={`Miniatura ${1}`}
                      className="w-full h-full object-cover"
                      src={producto?.imagenPrincipal?.url}
                    />
                  </button>
                {producto?.galeria_imagenes && producto.galeria_imagenes.length > 0 ? producto.galeria_imagenes.map((imgObj, index) => (
                  <button
                    key={index}
                    className={`thumbnail w-20 h-20 rounded-md overflow-hidden transition duration-200 `}
                    onClick={() => cambioImagen(imgObj.url)}
                  >
                    <img
                      alt={`Miniatura ${index + 1}`}
                      className="w-full h-full object-cover"
                      src={imgObj.url}
                    />
                  </button>
                ))
              : <p>No hay imágenes adicionales</p>}
              </div>
            </div>
          </div>

          {/* Sección de información del producto */}
          <div className="flex flex-col justify-center">

            <h1 className="text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-3">
              {producto?.nombre}
            </h1>

            <div className="flex items-center mb-4">
                <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Rating
                        name="half-rating-read"
                        value={producto?.valoracion||0}
                        precision={0.5}
                        readOnly
                      />
                      <Typography>({producto?.valoracion})</Typography>
                    </Box>
            </div>

            {/* Contenedor de sostenibilidad (agregado cerca de la valoración/precio) */}
            <div className="mb-4">
              {producto?.sostenibilidad === 'baja' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800 border border-yellow-200">Sostenibilidad: Baja</span>
              )}
              {producto?.sostenibilidad === 'media' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800 border border-green-200">Sostenibilidad: Media</span>
              )}
              {producto?.sostenibilidad === 'alta' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-700 text-white shadow-lg ring-2 ring-green-300">Sostenibilidad: Alta</span>
              )}
            </div>

            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              {producto?.descripcion}
            </p>

            <div className="mb-6">
  {producto && (
    <span className="text-4xl font-bold text-[var(--primary-color)]">
      {cupon ? (
        <div className="flex flex-col">
          <div className="flex items-center">
            <span className="mr-2 text-gray-500 line-through">
              ${producto.precio}
            </span>
            <span className="text-green-700">-{cupon.porcentajeDescuento}%</span>
          </div>
          <div>
            $
            {(
              producto.precio -
              (producto.precio * cupon.porcentajeDescuento) / 100
            ).toFixed(2)}
          </div>
        </div>
      ) : producto.oferta ? (
        <div className="flex flex-col">
          <div className="flex items-center">
            <span className="mr-2 text-gray-500 line-through">
              ${producto.precio}
            </span>
            <span className="text-green-700">-{producto.descuento}%</span>
          </div>
          <div>
            $
            {(
              producto.precio -
              (producto.precio * producto.descuento) / 100
            ).toFixed(2)}
          </div>
        </div>
      ) : (
        <div>${producto.precio}</div>
      )}
    </span>
  )}
</div>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center border border-[var(--accent-color)] rounded-full">
                <button
                  className="p-2 text-[var(--accent-color)] hover:bg-[var(--secondary-color)] rounded-l-full"
                  onClick={() => handleQuantityChange(-1)}
                >
                  <CircleX/>
                </button>
                <span className="px-4 font-medium">{quantity}</span>
                <button
                  className="p-2 text-[var(--accent-color)] hover:bg-[var(--secondary-color)] rounded-r-full"
                  onClick={() => handleQuantityChange(1)}
                >
                 <CirclePlus/>
                </button>
              </div>

              <button
                className="flex-1 px-8 py-4 text-lg font-bold text-white bg-[var(--primary-color)] rounded-full hover:bg-[var(--accent-color)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] focus:ring-offset-2 focus:ring-offset-[var(--background-color)] transition-colors flex items-center justify-center"
                onClick={agregarAlCarrito}
                >
                <ShoppingCart />
              
                Añadir al carrito
              </button>
            </div>

            <div className="border-t border-[var(--accent-color)]/20 pt-4">
              <div className="flex items-center text-sm text-[var(--text-secondary)]">
                <span
                  className={`material-icons text-base mr-2 ${
                    producto?.stock > 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {producto?.stock > 0 ? <Check></Check> : <X></X>}
                </span>
                <span>
                  {producto?.stock > 0 ? "En stock, listo para enviar" : "Agotado"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de archivos asociados */}
        {/* <div className="mt-12 pt-8 border-t border-[var(--accent-color)]/20">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
            Archivos Asociados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {files.length && files.map((file,) => (
              <div
                key={file.id}
                className="bg-[var(--secondary-color)] rounded-lg p-6 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <span className="material-icons text-5xl text-[var(--primary-color)] mb-4">
                  {'book'}
                </span>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                  {file.nombreOriginal}
                </h3>
                <button 
                className="mt-auto inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[var(--accent-color)] rounded-full hover:bg-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:ring-offset-2 focus:ring-offset-[var(--secondary-color)] transition-colors"
                onClick={() => dowloadFile(file.nombre)}
                >
                  <span className="material-icons mr-2 text-base">
                    download
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
    </>
  );
};

export default DetalleProducto;

