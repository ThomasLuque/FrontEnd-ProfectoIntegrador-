import { Link } from 'react-router-dom';

/**
 * Componente para mostrar la información de un producto en forma de tarjeta
 */
const ProductoCard = ({ producto }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-transparent hover:border-indigo-500 transition-colors duration-300 flex flex-col h-full">
      <h2 className="text-xl font-bold mb-4 text-white">{producto.nombre}</h2>
      <p className="text-lg font-semibold text-green-500 mb-2">Precio: ${producto.precio}</p>
      <p className="text-sm text-gray-400 mb-2">Categoría: {producto.categoria}</p>
      <p className="text-sm mb-4">
        Stock disponible: <span className={producto.stock > 0 ? 'text-green-500' : 'text-red-500'}>{producto.stock} unidades</span>
      </p>
      <Link 
        to={`/producto/${producto.id}`} 
        className="mt-auto py-2 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-md text-white text-center transition-colors duration-300"
      >
        Ver detalles
      </Link>
    </div>
  );
};



export default ProductoCard;
