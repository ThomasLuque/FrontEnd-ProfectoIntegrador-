import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import * as toast from "../../utils/toast";
import logoNaturalWish from "../../data/logoNaturalWish.png";

export default function LoginAdmin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Email y contraseña requeridos");
      return;
    }
    setLoading(true);
    try {
      const payload = { email, contraseña: password };
      const response = await api.post("/authAdmin/login", payload);

      const success = response?.data?.success || false;
  
      if (success) {
        console.log("Respuesta login admin:", response);
        const access = response.data.data.accessToken || null;
        const refresh = response.data.data.refreshToken || null;
        if (access) {
          localStorage.setItem("token", access);
        }
        if (refresh){ 
          localStorage.setItem("refreshToken", refresh);
        }
        toast.success("Inicio de sesión administrador correcto");
        window.location.href = "/admin"
      } else {
        const msg = response?.data?.message || response?.data?.msg || "No autorizado";
        setError(msg);
        toast.error(msg);
      }
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || err.message || "Error en la petición";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-6">
          <img src={logoNaturalWish} alt="Logo" className="h-20 mb-2" />
          <h2 className="text-2xl font-semibold text-white">Admin Login</h2>
          <p className="text-sm text-gray-300">Accede al panel de administración</p>
        </div>

        {error && (
          <div className="mb-4 p-2 bg-red-100 text-red-800 rounded">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-200 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="admin@ejemplo.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="********"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded text-white font-semibold ${loading ? 'bg-green-500/60 cursor-not-allowed' : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'}`}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-400">
          <Link to="/" className="hover:underline text-gray-200">Volver al sitio</Link>
        </div>
      </div>
    </div>
  );
}