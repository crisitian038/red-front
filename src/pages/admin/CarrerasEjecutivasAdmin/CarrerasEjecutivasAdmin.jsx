import { useState, useEffect } from "react";
import {
  listarCarrerasEjecutivasAdmin,
  crearCarreraEjecutiva,
  actualizarCarreraEjecutiva,
  eliminarCarreraEjecutiva,
  cambiarEstadoCarreraEjecutiva
} from "../../../api/carrerasEjecutivas.carrera.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import ConfirmModal from "../../../components/ConfirmModal";

const ITEMS_PER_PAGE = 10;

export default function CarrerasEjecutivasAdmin() {
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    modalidad: "EN LÍNEA",
    activa: true
  });
  const [filtroEstado, setFiltroEstado] = useState("TODAS");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [confirmType, setConfirmType] = useState("danger");

  useEffect(() => {
    cargarCarreras();
  }, []);

  const cargarCarreras = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await listarCarrerasEjecutivasAdmin();
      setCarreras(data);
    } catch (err) {
      console.error("Error:", err);
      setError("Error al cargar carreras ejecutivas");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setFormData({ ...formData, [name]: newValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) {
      setError("El nombre es requerido");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      if (editingId) {
        await actualizarCarreraEjecutiva(editingId, formData);
        setSuccess(`Carrera "${formData.nombre}" actualizada correctamente`);
      } else {
        await crearCarreraEjecutiva(formData);
        setSuccess(`Carrera "${formData.nombre}" creada correctamente`);
      }
      handleCancel();
      await cargarCarreras();
      setCurrentPage(1);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Error al guardar";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (carrera) => {
    setFormData({
      nombre: carrera.nombre || "",
      descripcion: carrera.descripcion || "",
      modalidad: carrera.modalidad || "EN LÍNEA",
      activa: Boolean(carrera.activa)
    });
    setEditingId(carrera.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openConfirmModal = (title, message, onConfirm, type = "danger") => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  };

  const handleToggleEstado = async (id, nuevoEstado) => {
    const accion = nuevoEstado ? 'activar' : 'desactivar';
    openConfirmModal(
      `Confirmar ${accion}`,
      `¿Estás seguro de que deseas ${accion} esta carrera?`,
      async () => {
        try {
          setLoading(true);
          await cambiarEstadoCarreraEjecutiva(id, nuevoEstado);
          setSuccess(`Carrera ${accion}da correctamente`);
          await cargarCarreras();
        } catch (err) {
          setError(`Error al ${accion} la carrera`);
        } finally {
          setLoading(false);
        }
      },
      nuevoEstado ? "success" : "danger"
    );
  };

  const handleDelete = (id) => {
    openConfirmModal(
      "Confirmar eliminación",
      "¿Estás seguro de que deseas eliminar esta carrera?",
      async () => {
        try {
          setLoading(true);
          await eliminarCarreraEjecutiva(id);
          setSuccess("Carrera eliminada correctamente");
          await cargarCarreras();
          setCurrentPage(1);
        } catch (err) {
          setError("Error al eliminar carrera");
        } finally {
          setLoading(false);
        }
      },
      "danger"
    );
  };

  const handleCancel = () => {
    setFormData({ nombre: "", descripcion: "", modalidad: "EN LÍNEA", activa: true });
    setEditingId(null);
    setShowForm(false);
  };

  const getExportData = () => carrerasFiltradas.map(c => ({
    Nombre: c.nombre,
    Descripción: c.descripcion,
    Modalidad: c.modalidad,
    "Activa": c.activa ? "Sí" : "No"
  }));

  const handleExportarExcel = () => exportToExcel(getExportData(), `carreras-ejecutivas`, `Carreras Ejecutivas`);
  const handleExportarPDF = () => exportToPDF(getExportData(), `carreras-ejecutivas`, `Carreras Ejecutivas`);

  const carrerasFiltradas = carreras.filter(carrera => {
    const pasaFiltroEstado = 
      filtroEstado === "TODAS" ||
      (filtroEstado === "ACTIVAS" && carrera.activa === true) ||
      (filtroEstado === "INACTIVAS" && carrera.activa === false);

    const pasaFiltroBusqueda = 
      !searchTerm.trim() ||
      carrera.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carrera.descripcion?.toLowerCase().includes(searchTerm.toLowerCase());

    return pasaFiltroEstado && pasaFiltroBusqueda;
  });

  const totalPages = Math.ceil(carrerasFiltradas.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const carrerasPaginadas = carrerasFiltradas.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div style={{ padding: "30px", background: "#fafafc", minHeight: "100vh" }}>
      {/* Alerts */}
      {error && (
        <div style={{
          background: "#fee",
          border: "1px solid #f44336",
          color: "#c62828",
          padding: "15px 20px",
          borderRadius: "12px",
          marginBottom: "20px"
        }}>
          {error}
        </div>
      )}
      {success && (
        <div style={{
          background: "#e8f5e9",
          border: "1px solid #4CAF50",
          color: "#2e7d32",
          padding: "15px 20px",
          borderRadius: "12px",
          marginBottom: "20px"
        }}>
          ✓ {success}
        </div>
      )}

      {/* Form Toggle Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "#D4AF37",
            color: "#5A0C28",
            padding: "12px 28px",
            borderRadius: "40px",
            border: "none",
            fontWeight: 700,
            cursor: "pointer",
            marginBottom: "30px",
            boxShadow: "0 4px 12px rgba(212,175,55,0.3)"
          }}
        >
          <i className="fas fa-plus"></i> Nueva Carrera Ejecutiva
        </button>
      )}

      {/* Form */}
      {showForm && (
        <div style={{
          background: "white",
          borderRadius: "24px",
          padding: "30px",
          marginBottom: "30px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
        }}>
          <h3 style={{ color: "#5A0C28", marginBottom: "20px" }}>
            {editingId ? "Editar Carrera" : "Nueva Carrera Ejecutiva"}
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre de la carrera"
                value={formData.nombre}
                onChange={handleChange}
                required
                style={{
                  padding: "12px 16px",
                  borderRadius: "12px",
                  border: "1px solid #e0e0e0",
                  fontSize: "1rem"
                }}
              />
              <select
                name="modalidad"
                value={formData.modalidad}
                onChange={handleChange}
                style={{
                  padding: "12px 16px",
                  borderRadius: "12px",
                  border: "1px solid #e0e0e0",
                  fontSize: "1rem"
                }}
              >
                <option>EN LÍNEA</option>
                <option>PRESENCIAL</option>
                <option>HÍBRIDA</option>
              </select>
            </div>
            <textarea
              name="descripcion"
              placeholder="Descripción de la carrera"
              value={formData.descripcion}
              onChange={handleChange}
              rows={4}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "12px",
                border: "1px solid #e0e0e0",
                fontSize: "1rem",
                marginBottom: "20px",
                fontFamily: "inherit"
              }}
            />
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>
              <input
                type="checkbox"
                name="activa"
                checked={formData.activa}
                onChange={handleChange}
                style={{ cursor: "pointer" }}
              />
              <label style={{ cursor: "pointer", color: "#5A0C28" }}>Carrera activa</label>
            </div>
            <div style={{ display: "flex", gap: "15px" }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "#4CAF50",
                  color: "white",
                  padding: "12px 28px",
                  borderRadius: "40px",
                  border: "none",
                  fontWeight: 700,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.6 : 1
                }}
              >
                {editingId ? "Actualizar" : "Crear"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  background: "#f44336",
                  color: "white",
                  padding: "12px 28px",
                  borderRadius: "40px",
                  border: "none",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters & Search */}
      <div style={{
        display: "flex",
        gap: "20px",
        marginBottom: "30px",
        flexWrap: "wrap",
        alignItems: "center"
      }}>
        <input
          type="text"
          placeholder="Buscar carrera..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          style={{
            padding: "12px 16px",
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
            fontSize: "1rem",
            flex: 1,
            minWidth: "200px"
          }}
        />
        <select
          value={filtroEstado}
          onChange={(e) => {
            setFiltroEstado(e.target.value);
            setCurrentPage(1);
          }}
          style={{
            padding: "12px 16px",
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
            fontSize: "1rem"
          }}
        >
          <option>TODAS</option>
          <option>ACTIVAS</option>
          <option>INACTIVAS</option>
        </select>
        <button
          onClick={handleExportarExcel}
          style={{
            background: "#17a2b8",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          📊 Excel
        </button>
        <button
          onClick={handleExportarPDF}
          style={{
            background: "#dc3545",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          📄 PDF
        </button>
      </div>

      {/* Table */}
      {loading && carrerasPaginadas.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37" }}></i>
        </div>
      ) : carrerasFiltradas.length === 0 ? (
        <div style={{
          background: "white",
          borderRadius: "24px",
          padding: "40px",
          textAlign: "center",
          color: "#999"
        }}>
          No hay carreras para mostrar
        </div>
      ) : (
        <>
          <div style={{
            background: "white",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
          }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "linear-gradient(145deg, #5A0C28, #8c1d40)", color: "white" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 700 }}>Nombre</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 700 }}>Modalidad</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 700 }}>Estado</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 700 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {carrerasPaginadas.map((carrera, idx) => (
                  <tr
                    key={carrera.id}
                    style={{
                      borderBottom: "1px solid #e0e0e0",
                      background: idx % 2 === 0 ? "#fafafc" : "white"
                    }}
                  >
                    <td style={{ padding: "16px", fontWeight: 600, color: "#5A0C28" }}>
                      {carrera.nombre}
                    </td>
                    <td style={{ padding: "16px", color: "#666" }}>
                      {carrera.modalidad}
                    </td>
                    <td style={{ padding: "16px" }}>
                      <button
                        onClick={() => handleToggleEstado(carrera.id, !carrera.activa)}
                        style={{
                          background: carrera.activa ? "#4CAF50" : "#f44336",
                          color: "white",
                          padding: "6px 16px",
                          borderRadius: "40px",
                          border: "none",
                          cursor: "pointer",
                          fontSize: "0.75rem",
                          fontWeight: 700
                        }}
                      >
                        {carrera.activa ? "ACTIVA" : "INACTIVA"}
                      </button>
                    </td>
                    <td style={{ padding: "16px", textAlign: "center" }}>
                      <button
                        onClick={() => handleEdit(carrera)}
                        style={{
                          background: "#2196F3",
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          border: "none",
                          cursor: "pointer",
                          marginRight: "8px",
                          fontSize: "0.75rem"
                        }}
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(carrera.id)}
                        style={{
                          background: "#f44336",
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          border: "none",
                          cursor: "pointer",
                          fontSize: "0.75rem"
                        }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: page === currentPage ? "none" : "1px solid #e0e0e0",
                    background: page === currentPage ? "#D4AF37" : "white",
                    color: page === currentPage ? "#5A0C28" : "#666",
                    cursor: "pointer",
                    fontWeight: page === currentPage ? 700 : 400
                  }}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Confirm Modal */}
      {confirmModalOpen && (
        <ConfirmModal
          title={confirmTitle}
          message={confirmMessage}
          onConfirm={() => {
            confirmAction();
            setConfirmModalOpen(false);
          }}
          onCancel={() => setConfirmModalOpen(false)}
          type={confirmType}
        />
      )}
    </div>
  );
}
