import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  ChevronUp, 
  ChevronDown,
  Search,
  Filter,
  Tag
} from 'lucide-react';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';
import * as toast from '../../utils/toast';
import moment from 'moment';
import 'react-toastify/dist/ReactToastify.css';
import ConfirmationDialog from '../../components/ConfirmationDialog';
import Modal from '../../components/Modal';
import Pagination from '../../components/Paginacion';
import RenderSkeletonRows from '../../components/RenderSkeletonRows';

function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState('nombre');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage,setItemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCupon, setEditingCupon] = useState(null);
  const { token } = useAuthStore();
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [formData, setFormData] = useState({
    nombre: '',
    porcentajeDescuento: '',
    codigoCupon: '',
    activo: true
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [cuponToDelete, setCuponToDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  // Debounce de búsqueda
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timerId);
  }, [searchTerm]);

  // Fetch al cambiar filtros
  useEffect(() => {
    fetchCupones();
  }, [currentPage, debouncedSearchTerm, statusFilter, sortField, sortDirection]);

  const fetchCupones = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchTerm || undefined,
        activo: statusFilter === 'all' ? undefined : statusFilter === 'true',
        sort: sortField,
        direction: sortDirection
      };
      const response = await api.get('/gestionCupones', {
        params,
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data && response.data.data) {
        setCupones(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotalItems(response.data.pagination?.totalItems || 0);
      } else {
        setCupones([]);
        setTotalPages(1);
        setTotalItems(0);
      }
    } catch (error) {
      console.error('Error al obtener cupones:', error);
      toast.error('Error al cargar los cupones');
      setCupones([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (column) => {
    if (sortField === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(column);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleOpenModal = (cupon = null) => {
    if (cupon) {
      setEditingCupon(cupon);
      setFormData({
        nombre: cupon.nombre,
        porcentajeDescuento: cupon.porcentajeDescuento,
        codigoCupon: cupon.codigoCupon,
        activo: cupon.activo
      });
    } else {
      setEditingCupon(null);
      setFormData({
        nombre: '',
        porcentajeDescuento: '',
        codigoCupon: '',
        activo: true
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
      if (editingCupon) {
        await api.put(`/cuponDescuento/${editingCupon.id}`, dataToSend, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Cupón actualizado con éxito');
      } else {
        await api.post('/cuponDescuento', dataToSend, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Cupón creado con éxito');
      }
      handleCloseModal();
      fetchCupones();
    } catch (error) {
      console.error('Error al guardar cupón:', error);
      toast.error(error.response?.data?.message || 'Error al guardar cupón');
    }
  };

  const handleDeleteClick = (cupon) => {
    setCuponToDelete(cupon);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (cuponToDelete) {
      try {
        await api.delete(`/cuponDescuento/${cuponToDelete.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Cupón eliminado con éxito');
        fetchCupones();
      } catch (error) {
        console.error('Error al eliminar cupón:', error);
        toast.error('Error al eliminar el cupón');
      }
      setShowDeleteConfirm(false);
      setCuponToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setCuponToDelete(null);
  };

  const paginatedCupones = cupones || [];

  return (
    token &&
    <div className="p-6 bg-white dark:bg-gray-900 min-h-screen">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Tag className="mr-2" />
            Gestión de Cupones
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Administra los cupones de descuento</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar cupón..."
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
              <option value="all">Todos</option>
              <option value="true">Activos</option>
              <option value="false">Inactivos</option>
            </select>
            <Filter className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg hover:from-green-600 hover:to-green-800 transition-all duration-200 shadow-md"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nuevo Cupón
          </button>
        </div>
      </div>

      {/* Tabla */}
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
                  {sortField === 'nombre' &&
                    (sortDirection === 'asc'
                      ? <ChevronUp className="h-4 w-4 ml-1" />
                      : <ChevronDown className="h-4 w-4 ml-1" />)}
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
              >
                Porcentaje
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
              >
                Código
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('activo')}
              >
                <div className="flex items-center">
                  Estado
                  {sortField === 'activo' &&
                    (sortDirection === 'asc'
                      ? <ChevronUp className="h-4 w-4 ml-1" />
                      : <ChevronDown className="h-4 w-4 ml-1" />)}
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('createdAt')}
              >
                <div className="flex items-center">
                  Fecha Creación
                  {sortField === 'createdAt' &&
                    (sortDirection === 'asc'
                      ? <ChevronUp className="h-4 w-4 ml-1" />
                      : <ChevronDown className="h-4 w-4 ml-1" />)}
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
              paginatedCupones.map((cupon) => (
                <tr key={cupon.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {cupon.nombre}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {cupon.porcentajeDescuento}%
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {cupon.codigoCupon}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    <span className={
                      cupon.activo
                        ? 'px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }>
                      {cupon.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                    {moment(cupon.createdAt).format('DD/MM/YYYY HH:mm:ss')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenModal(cupon)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(cupon)}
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

      {/* Modal para crear/editar cupón */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingCupon ? 'Editar Cupón' : 'Crear Nuevo Cupón'}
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
                <label htmlFor="porcentajeDescuento" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Porcentaje de Descuento</label>
                <input
                  type="number"
                  id="porcentajeDescuento"
                  name="porcentajeDescuento"
                  value={formData.porcentajeDescuento}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="codigoCupon" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Código del Cupón</label>
                <input
                  type="text"
                  id="codigoCupon"
                  name="codigoCupon"
                  value={formData.codigoCupon}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="activo"
                  name="activo"
                  checked={formData.activo}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700"
                />
                <label htmlFor="activo" className="ml-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Activo</label>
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
                {editingCupon ? 'Actualizar' : 'Crear'}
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
          ¿Estás seguro de que deseas eliminar el cupón <strong>{cuponToDelete?.nombre}</strong>? 
        </ConfirmationDialog>
      )}
    </div>
  );
}

export default GestionCupones;
