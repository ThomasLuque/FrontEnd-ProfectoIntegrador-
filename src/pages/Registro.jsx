import { useState } from "react";
import logoNaturalWish from "../data/logoNaturalWish.png";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
export default function Registro() {
 const navigate=useNavigate()
  const [formdata, setFormData] =useState({
    nombre: "",
    telefono: "",
    email: "",
    contraseña: "",
    idRol:1

  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function registrarUsuario(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const nombre = event.target.nombre.value;
    const telefono = event.target.telefono.value;
    const email = event.target.email.value;
    const contraseña = event.target.contraseña.value;

    const payload = {
      nombre,
      telefono,
      email,
      contraseña,
      idRol: formdata.idRol ?? 1,
    };

    setLoading(true);
    try {
      const response = await api.post("/auth/register", payload);
      let ok = false;
      if (response && response.data) {
        if (response.data.success === true) {
          ok = true;
        } 
      }
      if (ok) {
        setSuccess("Usuario registrado con éxito");
        setFormData({ nombre: "", telefono: "", email: "", contraseña: "", idRol: 1 });
        // limpiar el formulario HTML
        event.target.reset();
        navigate("/login");
      } else {
        const msg = response?.data?.message || response?.data?.msg || "No se pudo registrar el usuario";
        setError(msg);
      }
      console.log(response?.data);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || "Error en la petición");
    } finally {
      setLoading(false);
    }
  }

  

  return (
    <div className='flex flex-col justify-center items-center bg-[url("https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg")] bg-center bg-cover h-screen w-full'>
      
     
      <img
        src={logoNaturalWish}
        alt="Logo Natural Wish"
        className="h-52 animate-fadeIn drop-shadow-lg"
      />

      
      <div className="h-auto w-96 bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-6 animate-scaleIn">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
          Crear cuenta
        </h2>

        
        <form onSubmit={registrarUsuario} className="flex flex-col gap-4">
          {/* feedback messages */}
          {success && (
            <div className="p-2 text-green-800 bg-green-100 rounded-md text-sm">{success}</div>
          )}
          {error && (
            <div className="p-2 text-red-800 bg-red-100 rounded-md text-sm">{error}</div>
          )}
          
          <div>
            <label className="block text-gray-700 font-medium">Nombre</label>
            <input
              type="text"
              name="nombre"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

         
          <div>
            <label className="block text-gray-700 font-medium">Teléfono</label>
            <input
              type="tel"
              name="telefono"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              name="email"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          
          <div>
            <label className="block text-gray-700 font-medium">Contraseña</label>
            <input
              type="password"
              name="contraseña"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          
          <button
            type="submit"
            disabled={loading}
            className={`mt-2 w-full py-2 rounded-xl transition-transform duration-300 shadow-md ${loading ? 'bg-green-300 text-white cursor-not-allowed' : 'bg-green-600 text-white hover:scale-102 hover:bg-green-700'}`}
          >
            {loading ? 'Registrando...' : 'Registrarme'}
          </button>
        </form>
      </div>
    </div>
  );
}


