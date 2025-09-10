import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  ChevronUp,
  ChevronDown,
  Search,
  Filter,
} from "lucide-react";
import api from "../../services/api";
import useAuthStore from "../../store/authStore";
import * as toast from "../../utils/toast";
import Modal from "../../components/Modal";
import Pagination from "../../components/Paginacion";
import RenderSkeletonRows from "../../components/RenderSkeletonRows";
import ConfirmationDialog from "../../components/ConfirmationDialog";

function GestionRoles() {
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [sortField, setSortField] = useState("codigo");
  const [sortDirection, setSortDirection] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRol, setEditingRol] = useState(null);
  const { token } = useAuthStore();
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [formData, setFormData] = useState({
    codigo: "",
    descripcion: "",
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [rolToDelete, setRolToDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  // Debounce de búsqueda
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timerId);
  }, [searchTerm]);

  // Cargar roles
  useEffect(() => {
    fetchRoles();
  }, [currentPage, debouncedSearchTerm, sortField, sortDirection]);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchTerm || undefined,
        sort: sortField,
        direction: sortDirection,
      };

      const response = await api.get("/gestionRoles", {
        params,
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data && response.data.data) {
        setRoles(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotalItems(response.data.pagination?.totalItems || 0);
      } else {
        setRoles([]);
        setTotalPages(1);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("Error al obtener roles:", error);
      toast.error("Error al cargar los roles");
      setRoles([]);
    } finally {
      setLoading(false);
    }
  };

  // Ordenamiento
  const handleSort = (column) => {
    if (sortField === column) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(column);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  // Formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpenModal = (rol = null) => {
    if (rol) {
      setEditingRol(rol);
      setFormData({
        codigo: rol.codigo,
        descripcion: rol.descripcion || "",
      });
    } else {
      setEditingRol(null);
      setFormData({
        codigo: "",
        descripcion: "",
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

      if (editingRol) {
        await api.put(`rol/${editingRol.id}`, dataToSend, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRoles(
          roles.map((r) =>
            r.id === editingRol.id ? { ...r, ...dataToSend } : r
          )
        );
        toast.success("Rol actualizado con éxito");
      } else {
        const response = await api.post(`/rol`, dataToSend, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data && response.data.data) {
          setRoles([...roles, response.data.data]);
          setTotalItems(totalItems + 1);
          toast.success("Rol creado con éxito");
        }
      }
      handleCloseModal();
      fetchRoles();
    } catch (error) {
      console.error("Error al guardar rol:", error);
      toast.error(error.response?.data?.message || "Error al guardar rol");
    }
  };

  const handleDeleteClick = (rol) => {
    setRolToDelete(rol);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (rolToDelete) {
      try {
        await api.delete(`rol/${rolToDelete.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRoles(roles.filter((r) => r.id !== rolToDelete.id));
        setTotalItems(totalItems - 1);
        toast.success("Rol eliminado con éxito");
        fetchRoles();
      } catch (error) {
        console.error("Error al eliminar rol:", error);
        toast.error("Error al eliminar el rol");
      }
      setShowDeleteConfirm(false);
      setRolToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setRolToDelete(null);
  };

  const paginatedRoles = roles || [];

  return (
    <div className="p-6 bg-white dark:bg-gray-900 min-h-screen">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            Gestión de Roles
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Administra los roles del sistema
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar rol..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

          <button
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg hover:from-green-600 hover:to-green-800 transition-all duration-200 shadow-md"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nuevo Rol
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort("codigo")}
              >
                <div className="flex items-center">
                  Código
                  {sortField === "codigo" &&
                    (sortDirection === "asc" ? (
                      <ChevronUp className="h-4 w-4 ml-1" />
                    ) : (
                      <ChevronDown className="h-4 w-4 ml-1" />
                    ))}
                </div>
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort("descripcion")}
              >
                <div className="flex items-center">
                  Descripción
                  {sortField === "descripcion" &&
                    (sortDirection === "asc" ? (
                      <ChevronUp className="h-4 w-4 ml-1" />
                    ) : (
                      <ChevronDown className="h-4 w-4 ml-1" />
                    ))}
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
              paginatedRoles.map((rol) => (
                <tr
                  key={rol.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {rol.codigo}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {rol.descripcion || "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenModal(rol)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(rol)}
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

      {/* Modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingRol ? "Editar Rol" : "Crear Nuevo Rol"}
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label
                  htmlFor="codigo"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Código
                </label>
                <input
                  type="text"
                  id="codigo"
                  name="codigo"
                  value={formData.codigo}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="descripcion"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Descripción
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
                  rows="3"
                />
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
                {editingRol ? "Actualizar" : "Crear"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Confirmación eliminación */}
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
          ¿Estás seguro de que deseas eliminar el rol{" "}
          <strong>{rolToDelete?.codigo}</strong>? Esta acción no se puede
          deshacer.
        </ConfirmationDialog>
      )}
    </div>
  );
}

export default GestionRoles;
