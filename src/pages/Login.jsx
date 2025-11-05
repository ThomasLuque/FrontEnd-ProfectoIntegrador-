import logoNaturalWish from "../data/logoNaturalWish.png";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";
import {singInWithGoogle} from "../firebase/services";
export default function Login() {

  const navigate = useNavigate();

// No necesitamos mantener formdata en el state: usaremos los valores del formulario directamente
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");

// ...existing code...
async function inicioSesionGoogle(event) {
  event.preventDefault();
  setError("");
  setSuccess("");
  setLoading(true);
  try {
    const response = await singInWithGoogle();
    if(response){
      localStorage.setItem("accessToken", response.accessToken );
      localStorage.setItem("refreshToken", response.refreshToken );
      localStorage.setItem("authGoogle", true );
    }
      setSuccess("Inicio de sesión exitoso con Google");
      navigate("/");
    }
    catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || "Error en la petición");
    } finally {
      setLoading(false);
    }

}
 async function inicioSesion(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const email = event.target.email.value;
    const contraseña = event.target.contraseña.value;
    const payload = { email, contraseña };
    setLoading(true);
    try {
      const response = await api.post("/auth/login", payload);
      // lógica simple: comprobar success o suscess y tratarlo como booleano
      let ok = false;
      if (response && response.data) {
        if (response.data.success === true) {
          ok = true;
        } 
      }
      if (ok) {
        setSuccess("Inicio de sesión exitoso");
        // limpiar el formulario HTML
        event.target.reset();
        // redirigir al home
        navigate("/");
      } else {
        const msg = response?.data?.message || response?.data?.msg || "No se pudo iniciar sesión";
        setError(msg);
      }
      localStorage.setItem("authGoogle", false );
      localStorage.setItem("nombreUsuario", response.data.usuario.nombre );
      localStorage.setItem("emailUsuario", response.data.usuario.email );
      localStorage.setItem("accessToken", response.data.data.accessToken );
      localStorage.setItem("refreshToken", response.data.data.refreshToken );
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || "Error en la petición");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className='flex flex-col justify-center items-center bg-[url("https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg")] bg-center bg-cover h-screen w-full'>
      {/* Logo con animación */}
      <img
        src={logoNaturalWish}
        alt="Logo Natural Wish"
        className="h-52 animate-fadeIn drop-shadow-lg"
      />

      {/* Contenedor del formulario */}
      <div className="h-auto w-96 bg-white/70 shadow-2xl rounded-2xl p-6 animate-scaleIn backdrop-blur-md">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
          Iniciar sesión
        </h2>

        {/* Formulario */}
        <form onSubmit={inicioSesion} className="flex flex-col gap-4">
          {success && (
            <div className="p-2 text-green-800 bg-green-100 rounded-md text-sm">{success}</div>
          )}
          {error && (
            <div className="p-2 text-red-800 bg-red-100 rounded-md text-sm">{error}</div>
          )}
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="text"
              name="email"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">
              Contraseña
            </label>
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
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <div className="flex flex-col items-center">
          {/* Links adicionales */}
          <p className="mt-5 text-sm text-gray-700 ">
            No tenes una cuenta creada:{" "}
            <Link
              to="/register"
              className="text-green-700 font-semibold hover:underline"
            >
              Crear mi cuenta
            </Link>
          </p>
          <div className="flex hover:cursor-pointer border-2 border-green-500 rounded-xl p-2 mt-4 hover:scale-102  transition-all duration-300 cursor-pointer">
            <img className="h-10 mr-2" src="https://thumbs.dreamstime.com/b/logotipo-del-nuevo-google-ha-cambiado-su-g-letra-381836338.jpg" alt="Logo Google"/>
          <button className="hover:cursor-pointer"  onClick={inicioSesionGoogle}>Iniciar sesion con google</button>
            </div>
         
        </div>
      </div>
    </div>
  );
}
