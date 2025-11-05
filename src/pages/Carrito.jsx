import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, X, Plus, Minus } from 'lucide-react';
import logoNaturalWish from '../data/logoNaturalWish.png';
import useAuth from '../hooks/useAuth';
import api from '../services/api.js';
import { Modal,Box,Typography } from '@mui/material';
export default function Carrito() {
  const {cupon}=useAuth()
  const navigate = useNavigate();
  const nombreUsuario = localStorage.getItem("nombreUsuario") 
  const emailUsuario = localStorage.getItem("emailUsuario")
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const {setCantidadCarrito}=useAuth()
  const [open, setOpen] = useState(false);
  const [openMensajeCompra,setOpenMensajeCompra]=useState(false)
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
   const handleOpenCompra = () => setOpenMensajeCompra(true);
  const handleCloseCompra = () => setOpenMensajeCompra(false);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: 24,
    padding: "24px",
    textAlign: "center",
  };
  useEffect(() => {
    try {
      const carrito = JSON.parse(localStorage.getItem('carrito'))||[];
     
      setItems(!carrito<=0 ? carrito : []);
    } catch (err) {
      console.error('No se pudo leer el carrito:', err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateLocal = (next) => {
    setItems(next);
    try {
      localStorage.setItem('carrito', JSON.stringify(next));
    } catch (err) {
      console.warn('No se pudo guardar el carrito en localStorage', err);
    }
  }

  const handleRemove = (id) => {
    const next = items.filter((it) => it.id !== id);
    setCantidadCarrito(next.length);
    updateLocal(next);
  }

  const changeQuantity = (id, delta) => {
    const next = items.map((it) => {
      if (it.id !== id) return it;
      const q = Math.max(1, (it.cantidad || 1) + delta);
      return { ...it, cantidad: q };
    });
    updateLocal(next);
  }

  const total = useMemo(() => {
  return items.reduce((sum, it) => {
    const precio = it.precio || 0;
    const cantidad = it.cantidad || 1;
    const descuento = it.oferta ? (precio * it.descuento) / 100 : 0;
    const cuponDescuento=cupon?(precio*cupon.porcentajeDescuento)/100:false
    const precioFinal =!cuponDescuento? precio - descuento:precio-cuponDescuento;

    return sum + precioFinal * cantidad;
  }, 0);
}, [items]);
  const envioEmail = async ()=>{
    let to=emailUsuario
    let subject='Compra realizada con exito'
    let text='Felicidades, su compra de Natural Wish esta en camino'
    let html=`<h2>Detalles del pedido:</h2><ul>${items.map(item => `<li>${item.nombre} - Cantidad: ${item.cantidad || 1} - Precio unitario: $${item.precio?.toFixed ? item.precio.toFixed(2) : item.precio}</li>`).join('')}</ul><p>Total: $${total.toFixed(2)}</p><p>Esperamos que disfrute de sus productos de Natural Wish. ¡Gracias por elegirnos!</p>`
    let usuario=nombreUsuario
    
    try{
      const response= await api.post("/emailSend", {to,subject,text,html,usuario})
      if(response.data.success){
        updateLocal([]);
        setCantidadCarrito(0)
        
      }else{
       alert('Hubo un problema al procesar tu compra. Por favor, intenta nuevamente más tarde.');
      }
    }
    catch(err){
      console.error('Error enviando email:', err); 
  }
}
  const handleCheckout = async() => {
   const token = localStorage.getItem('accessToken') || null;
   if(!token){
      handleOpen()
    return;
   }
   handleOpenCompra()
  envioEmail();
  }
  if (loading) return <div className="p-8">Cargando carrito...</div>;

  return (
    <div className='flex flex-col items-center bg-[url("https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg")] bg-center bg-cover min-h-screen w-full py-12'>
      <img src={logoNaturalWish} alt="Logo" className="h-40 mb-6 drop-shadow-lg" />

      <div className="w-full max-w-6xl bg-white/80 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2"><ShoppingCart /> Tu carrito</h1>
          <div className="text-sm text-gray-600">{items.length} productos</div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 text-gray-700">
            Tu carrito está vacío.
            <div className="mt-4">
              <Link to="/" className="text-green-700 font-semibold hover:underline">Ir a productos</Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {items.map((it) => (
                  <div key={it.id} className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm">
                    <img src={it.imagenPrincipal.url} alt={it.nombre} className="w-28 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">{it.nombre}</h3>
                        <button onClick={() => handleRemove(it.id)} className="text-red-500 hover:text-red-700 p-1 rounded">
                          <X size={18} />
                        </button>
                      </div>
                      <div className="text-sm text-gray-600">
                        Precio unitario: $
                        {it.precio?
                          cupon?it.precio-(it.precio*cupon.porcentajeDescuento)/100 
                          :
                            it.oferta?it.precio - (it.precio*it.descuento)/100 
                              : 
                              it.precio 
                              :
                              <p></p>}
                        </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button onClick={() => changeQuantity(it.id, -1)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><Minus size={14} /></button>
                        <div className="px-4 py-2 border rounded">{it.cantidad || 1}</div>
                        <button onClick={() => changeQuantity(it.id, 1)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><Plus size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-4">
                <div className="text-sm text-gray-600">Resumen</div>
                <div className="text-3xl font-bold text-[var(--primary-color)]">${total.toFixed(2)}</div>
              </div>
              <div className="flex flex-col gap-3">
                <button onClick={handleCheckout} className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700">Comprar ahora</button>
                <button onClick={() => { updateLocal([]),setCantidadCarrito(0) }} className="w-full py-2 bg-white border border-gray-200 rounded-lg text-gray-700">Vaciar carrito</button>
              </div>
            </aside>
          </div>
        )}
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Ocurrio un error
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Se requiere iniciar sesion con una cuenta para realizar una compra .
          </Typography>
         <div className="mt-6 flex justify-center">
          <button
            onClick={()=>{navigate('/login')}}
            className="px-4 py-2 m-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
          >
            Inciar sesion
          </button>
          <button
            onClick={handleClose}
            className="px-4 py-2 m-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition"
          >
            Cerrar
          </button>
        </div>
        </Box>
      </Modal>
      <Modal
        open={openMensajeCompra}
        onClose={handleCloseCompra}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Compra exitosa
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Su compra fue realizada con exito👍, revisa tu correo para ver su resumen!😁
          </Typography>
         <div className="mt-6 flex justify-center">
          <button
            onClick={handleCloseCompra}
            className="px-4 py-2 m-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
          >
            Aceptar
          </button>
        </div>
        </Box>
      </Modal>
    </div>
  );
}
