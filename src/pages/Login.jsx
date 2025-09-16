import React from "react";
import logoNaturalWish from "../data/logoNaturalWish.png";
import { Link } from "react-router-dom";

export default function Login() {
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
        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="text"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">
              Contraseña
            </label>
            <input
              type="password"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-green-600 text-white py-2 rounded-xl hover:bg-green-600 hover:scale-102 transition-transform duration-300 shadow-md"
          >
            Ingresar
          </button>
        </form>
        <div className="flex flex-col items-center">
          {/* Links adicionales */}
          <p className="mt-5 text-sm text-gray-700 ">
            No tengo una cuenta creada:{" "}
            <Link
              to="/register"
              className="text-green-700 font-semibold hover:underline"
            >
              Crear mi cuenta
            </Link>
          </p>
          <Link
            to="/recoverPassword"
            className="text-sm text-gray-600 hover:text-green-600 transition-colors "
          >
            Olvidé mi contraseña
          </Link>
        </div>
      </div>
    </div>
  );
}
