import React, { useState, useEffect} from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  ChevronUp, 
  ChevronDown,
  Search,
  Filter,
  Tag,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import api from '../../services/api';
// import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import * as toast from '../../utils/toast';
import moment from 'moment';
import 'react-toastify/dist/ReactToastify.css';
import ConfirmationDialog from '../../components/ConfirmationDialog';
import Modal from '../../components/Modal';
import Pagination from '../../components/Paginacion';
import RenderSkeletonRows from '../../components/RenderSkeletonRows';

const API_URL = '/categorias';

function GestionCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState('nombre');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage,setItemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState(null);
  const { token } = useAuthStore();
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    activa: true
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [categoriaToDelete, setCategoriaToDelete] = useState(null);

  const [loading, setLoading] = useState(false);
  const [productosCount, setProductosCount] = useState({});

  // Efecto para manejar el debounce de la búsqueda
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500); // Esperar 500ms después de que el usuario deje de escribir

    return () => {
      clearTimeout(timerId);
    };
  }, [searchTerm]);

  // Efecto para realizar la búsqueda cuando cambian los filtros
  useEffect(() => {
    fetchCategorias();
  }, [currentPage, debouncedSearchTerm, statusFilter, sortField, sortDirection]);

  const fetchCategorias = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchTerm || undefined,
        activa: statusFilter === 'all' ? undefined : statusFilter === 'true',
        sort: sortField,
        direction: sortDirection
      };
      const response = await api.get('/gestionCategorias', { 
        params,
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data && response.data.data) {
        setCategorias(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotalItems(response.data.pagination?.totalItems || 0);
        
        // Obtener conteo de productos por categoría
        const ids = response.data.data.map(cat => cat.id);
        await fetchProductosCount(ids);
      } else {
        setCategorias([]);
        setTotalPages(1);
        setTotalItems(0);
      }
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      toast.error('Error al cargar las categorías');
      setCategorias([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductosCount = async (categoriaIds) => {
    try {
      const counts = {};
      
      // Obtener conteo de productos para cada categoría
      for (const id of categoriaIds) {
        const response = await api.get(`categoria/${id}/productos`, {
          params: { limit: 1 },
          headers: { Authorization: `Bearer ${token}` }
        });
        counts[id] = response.data.pagination?.totalItems || 0;
      }
      
      setProductosCount(counts);
    } catch (error) {
      console.error('Error al obtener conteo de productos:', error);
    }
  };

  // Manejo de ordenamiento
  const handleSort = (column) => {
    if (sortField === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(column);
      setSortDirection('asc');
    }
    setCurrentPage(1); // Resetear a la primera página al cambiar ordenamiento
  };

  // Manejo de formulario y CRUD
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleOpenModal = (categoria = null) => {
    if (categoria) {
      setEditingCategoria(categoria);
      setFormData({
        nombre: categoria.nombre,
        descripcion: categoria.descripcion || '',
        activa: categoria.activa
      });
    } else {
      setEditingCategoria(null);
      setFormData({
        nombre: '',
        descripcion: '',
        activa: true
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = { ...formData };
      
      if (editingCategoria) {
        await api.put(`categoria/${editingCategoria.id}`, dataToSend, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCategorias(categorias.map(cat => cat.id === editingCategoria.id ? { ...cat, ...dataToSend } : cat));
        toast.success('Categoría actualizada con éxito');
      } else {
        const response = await api.post(`/categoria`, dataToSend, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.data && response.data.data) {
          setCategorias([...categorias, response.data.data]);
          setTotalItems(totalItems + 1);
          toast.success('Categoría creada con éxito');
        }
      }
      handleCloseModal();
      fetchCategorias(); // Refrescar la lista
    } catch (error) {
      console.error('Error al guardar categoría:', error);
      toast.error(error.response?.data?.message || 'Error al guardar categoría');
    }
  };

  const handleDeleteClick = (categoria) => {
    setCategoriaToDelete(categoria);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (categoriaToDelete) {
      try {
        await api.delete(`categoria/${categoriaToDelete.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCategorias(categorias.filter(cat => cat.id !== categoriaToDelete.id));
        setTotalItems(totalItems - 1);
        toast.success('Categoría eliminada con éxito');
        fetchCategorias(); // Refrescar la lista
      } catch (error) {
        console.error('Error al eliminar categoría:', error);
        toast.error('Error al eliminar la categoría');
      }
      setShowDeleteConfirm(false);
      setCategoriaToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setCategoriaToDelete(null);
  };

  // Paginación
  const paginatedCategorias = categorias || [];

  // Renderizado del componente
  return (
    token &&
    <div className="p-6 bg-white dark:bg-gray-900 min-h-screen">
      {/* Estilos para la animación de la barra de progreso */}
      <style>{`
        .animate-progress {
          animation: progress 2s infinite;
        }
        @keyframes progress {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Tag className="mr-2" />
            Gestión de Categorías
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Administra las categorías de productos</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar categoría..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          
          <div className="relative">
            <select
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none dark:bg-gray-700 dark:text-white"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Todas</option>
              <option value="true">Activas</option>
              <option value="false">Inactivas</option>
            </select>
            <Filter className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg hover:from-green-600 hover:to-green-800 transition-all duration-200 shadow-md"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nueva Categoría
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('nombre')}
              >
                <div className="flex items-center">
                  Nombre
                  {sortField === 'nombre' && (
                    sortDirection === 'asc' ? 
                    <ChevronUp className="h-4 w-4 ml-1" /> : 
                    <ChevronDown className="h-4 w-4 ml-1" />
                  )}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('descripcion')}
              >
                <div className="flex items-center">
                  Descripción
                  {sortField === 'descripcion' && (
                    sortDirection === 'asc' ? 
                    <ChevronUp className="h-4 w-4 ml-1" /> : 
                    <ChevronDown className="h-4 w-4 ml-1" />
                  )}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
              >
                <div className="flex items-center">
                  Productos
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('activa')}
              >
                <div className="flex items-center">
                  Estado
                  {sortField === 'activa' && (
                    sortDirection === 'asc' ? 
                    <ChevronUp className="h-4 w-4 ml-1" /> : 
                    <ChevronDown className="h-4 w-4 ml-1" />
                  )}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('createdAt')}
              >
                <div className="flex items-center">
                  Fecha Creación
                  {sortField === 'createdAt' && (
                    sortDirection === 'asc' ? 
                    <ChevronUp className="h-4 w-4 ml-1" /> : 
                    <ChevronDown className="h-4 w-4 ml-1" />
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              <RenderSkeletonRows itemsPerPage={itemsPerPage} />
            ) : (
              paginatedCategorias.map((categoria) => (
                <tr key={categoria.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {categoria.nombre}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {categoria.descripcion || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {productosCount[categoria.id] || 0} productos
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span className={
                      categoria.activa 
                        ? 'px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                        : 'px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }>
                      {categoria.activa ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {moment(categoria.createdAt).format('DD/MM/YYYY HH:mm:ss')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleOpenModal(categoria)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(categoria)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Paginación */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={(page) => setCurrentPage(page)}
      />
      
      {/* Modal para crear/editar categoría */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingCategoria ? 'Editar Categoría' : 'Crear Nueva Categoría'}
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descripción</label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
                  rows="3"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="activa"
                  name="activa"
                  checked={formData.activa}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700"
                />
                <label htmlFor="activa" className="ml-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Activo</label>
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                {editingCategoria ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </form>
        </Modal>
      )}
      
      {/* Popup de confirmación de eliminación */}
      {showDeleteConfirm && (
        <ConfirmationDialog
          isOpen={showDeleteConfirm}
          onClose={handleCancelDelete}
          title="Confirmar Eliminación"
          onConfirm={handleConfirmDelete}
          confirmText="Eliminar"
          cancelText="Cancelar"
          confirmClass="bg-red-500 hover:bg-red-600 text-white"
        >
          ¿Estás seguro de que deseas eliminar la categoría <strong>{categoriaToDelete?.nombre}</strong>? Esta acción no se puede deshacer.
          {productosCount[categoriaToDelete?.id] > 0 && (
            <p className="mt-2 text-yellow-600 dark:text-yellow-400">
              ¡Atención! Esta categoría tiene {productosCount[categoriaToDelete?.id]} productos asociados.
            </p>
          )}
        </ConfirmationDialog>
      )}
    </div>
  );
};

export default GestionCategorias;
