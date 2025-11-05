import React from 'react';
import useAuthStore from '../store/authStore';
import { Link,useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Users, Tag, Home, LogOut,UserCog,Percent,Package } from 'lucide-react'
export default function CabezeraAdmin() {
  const { token, logout } = useAuthStore()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate=useNavigate();
  return (

   <div className=" bg-gray-900">
        {token && (
          <nav className="bg-white dark:bg-gray-800 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex">
                  <div className="flex-shrink-0 flex items-center">
                    <span className="text-xl font-bold text-green-400">Admin Panel</span>
                  </div>
                  <div className="hidden md:ml-6 md:flex md:space-x-4">
                    <Link to="/admin" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-green-300 dark:text-gray-300 dark:hover:text-white">
                      <Home className="h-5 w-5 mr-1" />
                      Inicio
                    </Link>
                    <Link to="/admin/gestionCategorias" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-green-300 dark:text-gray-300 dark:hover:text-white">
                      <Tag className="h-5 w-5 mr-1" />
                      Categorías
                    </Link>
                    <Link to="/admin/gestionRoles" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-green-300 dark:text-gray-300 dark:hover:text-white">
                      <UserCog className="h-5 w-5 mr-1" />
                      Roles
                    </Link>
                    <Link to="/admin/gestionCupones" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-green-300 dark:text-gray-300 dark:hover:text-white">
                      <Percent className="h-5 w-5 mr-1" />
                      Cupones
                    </Link>
                     <Link to="/admin/gestionProductos" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-green-300 dark:text-gray-300 dark:hover:text-white">
                      <Package className="h-5 w-5 mr-1" />
                      Productos
                    </Link>
                  </div>
                </div>
                <div className="hidden md:flex items-center">
                  <button
                    onClick={() => {
                    
                    navigate('/');
                  }}
                    className="mr-12 inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                   Ir a tienda
                  </button>
                  <button
                    onClick={() => {
                    logout();
                    navigate('/loginAdmin');
                  }}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                    Cerrar Sesión
                  </button>
                </div>
                <div className="-mr-2 flex items-center md:hidden">
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-400 dark:hover:bg-gray-700 dark:hover:text-white"
                  >
                    <span className="sr-only">Abrir menú</span>
                    <svg
                      className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <svg
                      className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Menú móvil */}
            <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
              <div className="pt-2 pb-3 space-y-1">
                <Link
                  to="/"
                  className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-green-300 dark:text-gray-300 dark:hover:bg-gray-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Home className="h-5 w-5 mr-1 inline" />
                  Inicio
                </Link>
                <Link
                  to="/usuarios"
                  className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-green-300 dark:text-gray-300 dark:hover:bg-gray-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Users className="h-5 w-5 mr-1 inline" />
                  Usuarios
                </Link>
                <Link
                  to="/categorias"
                  className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-green-300 dark:text-gray-300 dark:hover:bg-gray-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Tag className="h-5 w-5 mr-1 inline" />
                  Categorías
                </Link>
                <button
                  onClick={() => {
                    logout();
                    navigate('/loginAdmin');
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-green-300 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  <LogOut className="h-5 w-5 mr-1 inline" />
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </nav>
         
        )}
    </div>
  )
}