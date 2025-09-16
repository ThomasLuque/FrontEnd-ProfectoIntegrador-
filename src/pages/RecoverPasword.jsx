import React from "react";
import logoNaturalWish from "../data/logoNaturalWish.png";

export default function RecoverPassword() {
  return (
    <div className='flex flex-col justify-center items-center bg-[url("https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg")] bg-center bg-cover h-screen w-full'>
      
      {/* Logo con animación */}
      <img
        src={logoNaturalWish}
        alt="Logo Natural Wish"
        className="h-52 animate-fadeIn drop-shadow-lg"
      />

      {/* Contenedor del formulario */}
      <div className="h-auto w-96 bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-6 animate-scaleIn">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
          Recuperar contraseña
        </h2>

        <p className="text-sm text-gray-600 mb-4 text-center">
          Ingresá tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
        </p>

        {/* Formulario */}
        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              className="border border-gray-400 rounded-xl w-full p-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
            />
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="mt-2 bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 hover:scale-105 transition-transform duration-300 shadow-md"
          >
            Enviar enlace
          </button>
        </form>
      </div>
    </div>
  );
}
