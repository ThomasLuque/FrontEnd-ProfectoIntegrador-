import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  ChevronUp,
  ChevronDown,
  Search,
  Filter,
  Package,
  X,
} from "lucide-react";
import api from "../../services/api";
import useAuthStore from "../../store/authStore";
import * as toast from "../../utils/toast";
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import Modal from "../../components/Modal";
import Pagination from "../../components/Paginacion";
import RenderSkeletonRows from "../../components/RenderSkeletonRows";

function GestionProductos() {
  // Estado para previews de nuevas imágenes de galería
  const [galeriaPreview, setGaleriaPreview] = useState([]);
  const [productos, setProductos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState("nombre");
  const [sortDirection, setSortDirection] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage,setItemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProducto, setEditingProducto] = useState(null);
  const { token } = useAuthStore();
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [categorias, setCategorias] = useState(null);
  const [formData, setFormData] = useState({
    idAdministrador: 1,
    nombre: "",
    descripcion: "",
    precio: 0,
    sostenibilidad: "baja",
    activo: true,
    imagenPrincipal: { url: "", publicId: "" },
    imagen: null,
    galeria_imagenes: [],
    valoracion: null,
    oferta: false,
    descuento: 0,
    stock: 1,
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [productoToDelete, setProductoToDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  // debounce búsqueda
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timerId);
  }, [searchTerm]);

  // fetch productos
  useEffect(() => {
    fetchProductos();
    fetchCategorias();
  }, [
    currentPage,
    debouncedSearchTerm,
    statusFilter,
    sortField,
    sortDirection,
  ]);

  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    // Limpiar al desmontar
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isModalOpen]);

  const fetchProductos = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchTerm || undefined,
        activo: statusFilter === "all" ? undefined : statusFilter === "true",
        sort: sortField,
        direction: sortDirection,
      };
      const response = await api.get("/gestionProductos", {
        params,
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data && response.data.data) {
        setProductos(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotalItems(response.data.pagination?.totalItems || 0);
      } else {
        setProductos([]);
        setTotalPages(1);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("Error al obtener productos:", error);
      toast.error("Error al cargar los productos");
      setProductos([]);
    } finally {
      setLoading(false);
    }
  };
  const fetchCategorias = async () => {
    try {
      const response = await api.get("/categorias");
      if (response && response.data) {
        setCategorias(response.data);
      }
    } catch (error) {
      console.error("Error al obtener categorías:", error);
    }
  };

  const fetchCategoriaById = (id) => {
    try{
      const categoria = categorias.find((cat) => cat.id === id);
      return categoria ? categoria.nombre : "Sin categoría";
    }catch(error){
      console.error("Error al obtener la categoría por ID:", error);
  }}

  const handleSort = (column) => {
    if (sortField === column) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(column);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  // Cuando el usuario selecciona imágenes para la galería
  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (name === "galeria_imagenes" && files) {
      const archivos = Array.from(files);
      setGaleriaPreview((prevPreview) => [
        ...prevPreview,
        ...archivos.map((file) => URL.createObjectURL(file)),
      ]);
      setFormData((prev) => ({
        ...prev,
        galeria_imagenes: [
          ...(prev.galeria_imagenes && prev.galeria_imagenes[0] instanceof File
            ? []
            : prev.galeria_imagenes),
          ...archivos,
        ],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]:
          type === "checkbox" ? checked : type === "file" ? files[0] : value,
      }));
    }
  };
  // Sube las imágenes de galería al backend y devuelve las URLs
  const subirGaleria = async (archivos) => {
    const data = new FormData();
    archivos.forEach((file) => data.append("imagenes", file));
    const res = await api.post("/upload/galeria", data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    // El backend debe devolver { data: [{url, publicId}] }
    return res.data.data;
  };

  const handleOpenModal = (producto = null) => {
    if (producto) {
      setEditingProducto(producto);
      setFormData({
        idAdministrador: 1,
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: producto.precio,
        sostenibilidad: producto.sostenibilidad,
        activo: producto.activo,
        imagenPrincipal: producto.imagenPrincipal || { url: "", publicId: "" },
        imagen: null, // se carga solo si cambia
        galeria_imagenes: producto.galeria_imagenes || [],
        valoracion: producto.valoracion,
        oferta: producto.oferta,
        descuento: producto.descuento,
        stock: producto.stock,
      });
    } else {
      setEditingProducto(null);
      setFormData({
        idAdministrador: 1,
        nombre: "",
        descripcion: "",
        precio: 0,
        sostenibilidad: "baja",
        activo: true,
        imagen: null,
        imagenPrincipal: { url: "", publicId: "" },
        galeria_imagenes: [],
        valoracion: null,
        oferta: false,
        descuento: 0,
        stock: 0,
        idCategoria:null,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setGaleriaPreview([]);
  };

  // función auxiliar para subir imagen a Cloudinary usando el endpoint del backend (con axios)
  const uploadImage = async (file) => {
    const formDataImg = new FormData();
    formDataImg.append("imagen", file);
    try {
      const response = await api.post("/upload/imagen-principal", formDataImg, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      if (!response.data || !response.data.data?.url)
        throw new Error("Error al subir imagen");
      console.log(response.data.data, "respuesta cloudinary");
      return {
        url: response.data.data.url,
        publicId: response.data.data.public_id, // URL de Cloudinary
      };
    } catch (error) {
      console.error("Error al subir imagen:", error);
      throw error;
    }
  };
  const eliminarImagenGaleria = async (publicId) => {
    try {
      await api.delete(`/imagen/${publicId}`);
      setFormData((prev) => ({
        ...prev,
        galeria_imagenes: prev.galeria_imagenes.filter(
          (img) => img.public_id !== publicId
        ),
      }));
    } catch (error) {
      console.error("Error al eliminar imagen:", error);
    }
  };

  const eliminarImagen = async (publicId) => {
    try {
      await api.delete(`/imagen/${publicId}`);
      setFormData((prev) => ({
        ...prev,
        imagenPrincipal: { url: "", publicId: "" },
      }));
    } catch (error) {
      console.error("Error al eliminar imagen:", error);
    }
  };

  // Cuando se envía el formulario para crear/editar producto
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let dataToSend = { ...formData };

      // 1. Subir imágenes de galería si hay archivos nuevos
      let nuevasImagenesGaleria = [];
      let imagenesGuardadas = [];
      if (formData.galeria_imagenes && formData.galeria_imagenes.length > 0) {
        // Separar archivos nuevos y objetos ya guardados
        nuevasImagenesGaleria = formData.galeria_imagenes.filter(
          (img) => img instanceof File
        );
        imagenesGuardadas = formData.galeria_imagenes.filter(
          (img) => typeof img === "object" && img.url
        );
        if (nuevasImagenesGaleria.length > 0) {
          const galeriaObjs = await subirGaleria(nuevasImagenesGaleria);
          dataToSend.galeria_imagenes = [...imagenesGuardadas, ...galeriaObjs];
        } else {
          dataToSend.galeria_imagenes = imagenesGuardadas;
        }
      }

      // 2. Subir imagen principal si corresponde
      if (formData.imagen) {
        const imgResult = await uploadImage(formData.imagen);
        // imgResult debe ser { url, public_id }
        dataToSend.imagenPrincipal = {
          url: imgResult.url,
          publicId: imgResult.publicId,
        };
      }

      // 3. Limpiar campo imagen (no enviar el archivo)
      delete dataToSend.imagen;

      // 4. Crear o actualizar producto
      if (editingProducto) {
        await api.put(`/producto/${editingProducto.id}`, dataToSend, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Producto actualizado con éxito");
      } else {
        if (!formData.imagen) throw new Error("Debes seleccionar una imagen");
        await api.post("/producto", dataToSend, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Producto creado con éxito");
      }

      handleCloseModal();
      fetchProductos();
    } catch (error) {
      toast.error("Error al guardar producto");
      console.error("Error al guardar producto:", error);
    }
  };

  const handleDeleteClick = (producto) => {
    setProductoToDelete(producto);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (productoToDelete) {
      try {
        await api.delete(`/producto/${productoToDelete.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Producto eliminado con éxito");
        fetchProductos();
      } catch (error) {
        console.error("Error al eliminar producto:", error);
        toast.error("Error al eliminar el producto");
      }
      setShowDeleteConfirm(false);
      setProductoToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setProductoToDelete(null);
  };

  const paginatedProductos = productos || [];

  return (
    token &&
    <div className="p-6 bg-white dark:bg-gray-900 min-h-screen">
      {/* encabezado */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Package className="mr-2" /> Gestión de Productos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Administra los productos de la tienda
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar producto..."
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
            <Plus className="h-5 w-5 mr-2" /> Nuevo Producto
          </button>
        </div>
      </div>

      {/* tabla */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th
                onClick={() => handleSort("nombre")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
              >
                <div className="flex items-center">
                  Nombre{" "}
                  {sortField === "nombre" &&
                    (sortDirection === "asc" ? (
                      <ChevronUp className="h-4 w-4 ml-1" />
                    ) : (
                      <ChevronDown className="h-4 w-4 ml-1" />
                    ))}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Precio
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Categoria
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Sostenibilidad
              </th>
              <th
                onClick={() => handleSort("activo")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 cursor-pointer"
              >
                <div className="flex items-center">
                  Estado{" "}
                  {sortField === "activo" &&
                    (sortDirection === "asc" ? (
                      <ChevronUp className="h-4 w-4 ml-1" />
                    ) : (
                      <ChevronDown className="h-4 w-4 ml-1" />
                    ))}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Oferta
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Descuento
              </th>
              <th
                onClick={() => handleSort("createdAt")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 cursor-pointer"
              >
                <div className="flex items-center">
                  Fecha Creación{" "}
                  {sortField === "createdAt" &&
                    (sortDirection === "asc" ? (
                      <ChevronUp className="h-4 w-4 ml-1" />
                    ) : (
                      <ChevronDown className="h-4 w-4 ml-1" />
                    ))}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              <RenderSkeletonRows itemsPerPage={itemsPerPage} />
            ) : (
              paginatedProductos.map((producto) => (
                <tr
                  key={producto.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 "
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {producto.nombre}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300 flex justify-end">
                    ${producto.precio}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {fetchCategoriaById(producto.idCategoria)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300 flex justify-end">
                    {producto.stock}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {producto.sostenibilidad}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    <span
                      className={
                        producto.activo
                          ? "px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                      }
                    >
                      {producto.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {producto.oferta ? "Sí" : "No"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300 flex justify-end">
                    {producto.descuento}%
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                    {moment(producto.createdAt).format("DD/MM/YYYY HH:mm:ss")}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenModal(producto)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(producto)}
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

      {/* paginación */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={(page) => setCurrentPage(page)}
      />

      {/* modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingProducto ? "Editar Producto" : "Crear Nuevo Producto"}
        >
          <div className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="text-white">Nombre</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                placeholder="Nombre"
                required
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
              />

              <label className="text-white">Descripción</label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleInputChange}
                placeholder="Descripción"
                required
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white">Precio</label>
                  <input
                    type="number"
                    name="precio"
                    value={formData.precio}
                    onChange={handleInputChange}
                    placeholder="Precio"
                    required
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-white">Sostenibilidad</label>
                  <select
                    name="sostenibilidad"
                    value={formData.sostenibilidad}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="Stock"
                    required
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-white">Valoración</label>
                  <input
                    type="number"
                    name="valoracion"
                    value={formData.valoracion || ""}
                    onChange={handleInputChange}
                    placeholder="Valoración"
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center mt-3">
                    <input
                      type="checkbox"
                      name="activo"
                      checked={formData.activo}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-white">Activo</span>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="oferta"
                      checked={formData.oferta}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-white">Oferta</span>
                  </div>
                </div>
                <div>
                  <label className="text-white">Descuento (%)</label>
                  <input
                    type="number"
                    name="descuento"
                    value={formData.descuento}
                    onChange={handleInputChange}
                    placeholder="Descuento"
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-white">Categorias</label>
                <div className="flex">
                <select name="idCategoria" onChange={handleInputChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white" >

                {categorias?categorias.map((cat)=>(
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                )) : (
                  <p className="text-gray-500 dark:text-gray-400">
                    No hay categorías disponibles
                  </p>
                )}
                  </select>
                </div>
              </div>

              <label className="text-white">Imagen de portada</label>
              <input
                type="file"
                name="imagen"
                onChange={handleInputChange}
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
              />
              {editingProducto ? (
                <div className="relative inline-block">
                  <img
                    src={formData.imagenPrincipal?.url}
                    alt="Imagen actual"
                    className="w-32 h-32 object-cover mt-2 rounded"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      eliminarImagen(formData.imagenPrincipal.publicId);
                    }}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full  hover:bg-red-700 mt-3 mr-1"
                  >
                    <X />
                  </button>
                </div>
              ) : null}
              <label className="text-white">Galería de imágenes</label>
              <input
                type="file"
                name="galeria_imagenes"
                multiple
                accept="image/*"
                onChange={handleInputChange}
                className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
              />
              <div>
                {(formData.galeria_imagenes?.length > 0 ||
                  galeriaPreview.length > 0) && (
                  <div className="flex space-x-2 overflow-x-auto py-2">
                    {/* Mostrar imágenes ya guardadas (objetos) */}
                    {console.log(formData.galeria_imagenes, "imagenes galeria")}
                    {formData.galeria_imagenes
                      ?.filter((img) => typeof img === "object" && img.url)
                      .map((imgObj, idx) => (
                        <div
                          key={"galeria-guardada-" + idx}
                          className="h-32 w-32 relative inline-block"
                        >
                          <img
                            src={imgObj.url}
                            className="w-full h-full object-cover rounded"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              eliminarImagenGaleria(imgObj.public_id);
                            }}
                            className="absolute top-0 right-0 bg-red-500 text-white rounded-full  hover:bg-red-700 mt-3 mr-1"
                          >
                            <X />
                          </button>
                        </div>
                      ))}
                    {/* Mostrar previews de nuevas imágenes seleccionadas */}
                    {galeriaPreview.map((src, idx) => (
                      <div key={"galeria-preview-" + idx} className="h-32 w-32">
                        <img
                          src={src}
                          className="w-full h-full object-cover rounded opacity-80"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                {editingProducto ? "Actualizar" : "Crear"}
              </button>
            </form>
          </div>
        </Modal>
      )}

      {/* confirmación delete */}
      <ConfirmationDialog
        isOpen={showDeleteConfirm}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Eliminar Producto"
        message="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
      />
    </div>
  );
}

export default GestionProductos;
