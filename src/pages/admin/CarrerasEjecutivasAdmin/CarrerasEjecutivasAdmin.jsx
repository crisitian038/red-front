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
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [confirmType, setConfirmType] = useState("danger");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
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

  useEffect(() => {
    cargarCarreras();
  }, []);

  // Filtros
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

  // Paginación
  const totalPages = Math.ceil(carrerasFiltradas.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const carrerasPaginadas = carrerasFiltradas.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Handlers de formulario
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

  const handleCancel = () => {
    setFormData({ nombre: "", descripcion: "", modalidad: "EN LÍNEA", activa: true });
    setEditingId(null);
    setShowForm(false);
  };

  // Modal de confirmación
  const openConfirmModal = (title, message, onConfirm, type = "danger") => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  };

  const handleToggleEstado = (id, nuevoEstado) => {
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

  // Exportación
  const getExportData = () => carrerasFiltradas.map(c => ({
    Nombre: c.nombre,
    Descripción: c.descripcion,
    Modalidad: c.modalidad,
    "Activa": c.activa ? "Sí" : "No"
  }));

  const handleExportarExcel = () => exportToExcel(getExportData(), `carreras-ejecutivas`, `Carreras Ejecutivas`);
  const handleExportarPDF = () => exportToPDF(getExportData(), `carreras-ejecutivas`, `Carreras Ejecutivas`);

  // Sidebar
  const handleSelectCarrera = (carrera) => {
    setSelectedCarrera(carrera);
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    sidebar.querySelector(".sidebar-title").textContent = "Detalle de Carrera Ejecutiva";
    sidebar.querySelector(".sidebar-subtitle").textContent = carrera.nombre;

    const content = sidebar.querySelector(".glossary-content");
    content.innerHTML = `
      <div class="glossary-entry">
        <strong>Modalidad:</strong>
        <div class="content">${carrera.modalidad}</div>
      </div>
      <div class="glossary-entry">
        <strong>Descripción:</strong>
        <div class="content">${carrera.descripcion || "Sin descripción"}</div>
      </div>
      <div class="glossary-entry" style="display: flex; align-items: center; justify-content: space-between; margin-top: 8px;">
        <strong style="color: #5A0C28;">Estado:</strong>
        <span style="
          background: ${carrera.activa ? "#e6f7e6" : "#ffe9e9"};
          color: ${carrera.activa ? "#2e7d32" : "#c62828"};
          padding: 6px 16px;
          border-radius: 40px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          border: 1px solid ${carrera.activa ? "#4CAF50" : "#f44336"}40;
          display: inline-block;
        ">
          ${carrera.activa ? "ACTIVA" : "INACTIVA"}
        </span>
      </div>
    `;
  };

  return (
    <div style={{ padding: isMobile ? "20px" : "30px", background: "#fafafc", minHeight: "100vh" }}>
      {/* ENCABEZADO */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
        marginBottom: "30px"
      }}>
        <div>
          <h1 style={{
            fontSize: isMobile ? "1.8rem" : "2.2rem",
            fontWeight: 800,
            color: "#5A0C28",
            marginBottom: "5px",
            position: "relative",
            paddingBottom: "15px"
          }}>
             Panel de Administración — Carreras Ejecutivas
            <span style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "80px",
              height: "4px",
              background: "#D4AF37",
              borderRadius: "4px"
            }}></span>
          </h1>
          <div style={{ color: "#6b7280", fontSize: "0.95rem" }}>
            Gestiona las carreras ejecutivas disponibles.
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => {
              setShowForm(!showForm);
              if (showForm) {
                setEditingId(null);
                setFormData({ nombre: "", descripcion: "", modalidad: "EN LÍNEA", activa: true });
              }
            }}
            style={{
              background: showForm ? "#f44336" : "#5A0C28",
              border: "none",
              borderRadius: "40px",
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              color: "white",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 4px 12px rgba(90,12,40,0.2)"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = showForm ? "#d32f2f" : "#8c1d40"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = showForm ? "#f44336" : "#5A0C28"; }}
          >
            <i className={`fas fa-${showForm ? "times" : "plus"}`}></i>
            {showForm ? "Cerrar" : (editingId ? "Editando..." : "Nueva Carrera")}
          </button>

          <button
            onClick={cargarCarreras}
            style={{
              background: "white",
              border: "1px solid #e0e0e0",
              borderRadius: "40px",
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              color: "#5A0C28",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; }}
          >
            <i className="fas fa-sync-alt"></i> Actualizar
          </button>

          <button
            onClick={handleExportarExcel}
            style={{
              background: "white",
              border: "1px solid #e0e0e0",
              borderRadius: "40px",
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              color: "#5A0C28",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; }}
          >
            <i className="fas fa-file-excel" style={{ color: "#2e7d32" }}></i> Excel
          </button>

          <button
            onClick={handleExportarPDF}
            style={{
              background: "white",
              border: "1px solid #e0e0e0",
              borderRadius: "40px",
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              color: "#5A0C28",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; }}
          >
            <i className="fas fa-file-pdf" style={{ color: "#c62828" }}></i> PDF
          </button>
        </div>
      </div>

      {/* ALERTAS */}
      {error && (
        <div style={{
          background: "#ffe9e9",
          borderLeft: "6px solid #c62828",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "25px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "#8b1e1e",
          fontWeight: 500
        }}>
          <i className="fas fa-exclamation-circle" style={{ fontSize: "1.5rem", color: "#c62828" }}></i>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div style={{
          background: "#e6f7e6",
          borderLeft: "6px solid #2e7d32",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "25px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "#1e3a1e",
          fontWeight: 500
        }}>
          <i className="fas fa-check-circle" style={{ fontSize: "1.5rem", color: "#2e7d32" }}></i>
          <span>{success}</span>
        </div>
      )}

      {/* FILTROS DE ESTADO */}
      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "25px"
      }}>
        {["TODAS", "ACTIVAS", "INACTIVAS"].map((status) => (
          <button
            key={status}
            onClick={() => {
              setFiltroEstado(status);
              setCurrentPage(1);
            }}
            style={{
              background: filtroEstado === status ? "#D4AF37" : "white",
              color: filtroEstado === status ? "#5A0C28" : "#5A0C28",
              border: filtroEstado === status ? "none" : "1px solid #e0e0e0",
              padding: "8px 20px",
              borderRadius: "40px",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: filtroEstado === status ? "0 4px 12px rgba(212,175,55,0.3)" : "none"
            }}
            onMouseEnter={(e) => {
              if (filtroEstado !== status) {
                e.currentTarget.style.background = "#f5f5f5";
                e.currentTarget.style.borderColor = "#D4AF37";
              }
            }}
            onMouseLeave={(e) => {
              if (filtroEstado !== status) {
                e.currentTarget.style.background = "white";
                e.currentTarget.style.borderColor = "#e0e0e0";
              }
            }}
          >
            {status}
          </button>
        ))}
      </div>

      {/* BÚSQUEDA */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "25px"
      }}>
        <div style={{
          background: "white",
          borderRadius: "50px",
          padding: "4px 4px 4px 20px",
          display: "flex",
          alignItems: "center",
          boxShadow: "0 5px 15px rgba(0,0,0,0.03)",
          border: "1px solid rgba(212,175,55,0.2)",
          flex: "1 1 300px"
        }}>
          <i className="fas fa-search" style={{ color: "#8c1d40", fontSize: "1rem", marginRight: "10px" }}></i>
          <input
            type="text"
            placeholder="Buscar por nombre o descripción..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              flex: 1,
              padding: "12px 0",
              border: "none",
              outline: "none",
              fontSize: "0.95rem",
              background: "transparent"
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              style={{
                background: "none",
                border: "none",
                padding: "8px 12px",
                color: "#999",
                cursor: "pointer",
                fontSize: "1rem"
              }}
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </div>

      {/* FORMULARIO */}
      {showForm && (
        <div style={{
          background: "white",
          borderRadius: "32px",
          padding: isMobile ? "30px 25px" : "40px 35px",
          marginBottom: "30px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
          border: "1px solid rgba(212,175,55,0.2)"
        }}>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "#5A0C28",
            marginBottom: "25px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <i className={`fas fa-${editingId ? "edit" : "plus"}`} style={{ color: "#D4AF37" }}></i>
            {editingId ? "Editar Carrera Ejecutiva" : "Nueva Carrera Ejecutiva"}
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Nombre de la Carrera *
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ej. Dirección de Proyectos"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Descripción
              </label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows="4"
                placeholder="Describe la carrera"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  resize: "vertical"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Modalidad *
              </label>
              <select
                name="modalidad"
                value={formData.modalidad}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  background: "white",
                  cursor: "pointer"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <option value="EN LÍNEA">En Línea</option>
                <option value="PRESENCIAL">Presencial</option>
                <option value="HÍBRIDA">Híbrida</option>
              </select>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "30px",
              padding: "10px",
              background: "#fafafc",
              borderRadius: "16px"
            }}>
              <input
                type="checkbox"
                name="activa"
                checked={formData.activa}
                onChange={handleChange}
                style={{
                  width: "20px",
                  height: "20px",
                  accentColor: "#D4AF37",
                  cursor: "pointer"
                }}
              />
              <span style={{ fontWeight: 600, color: "#5A0C28" }}>Carrera activa (visible para usuarios)</span>
            </div>

            <div style={{ display: "flex", gap: "15px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  background: "transparent",
                  border: "2px solid #5A0C28",
                  color: "#5A0C28",
                  padding: "14px 28px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#5A0C28"; e.currentTarget.style.color = "white"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#5A0C28"; }}
              >
                <i className="fas fa-times"></i> Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: loading ? "#ccc" : "#D4AF37",
                  border: "none",
                  color: "#5A0C28",
                  padding: "14px 32px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: loading ? "default" : "pointer",
                  transition: "all 0.2s",
                  boxShadow: loading ? "none" : "0 8px 16px rgba(212,175,55,0.25)"
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#C99B2E";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
                  }
                }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    {editingId ? "Guardando..." : "Creando..."}
                  </>
                ) : (
                  <>
                    <i className="fas fa-save"></i>
                    {editingId ? "Actualizar" : "Crear Carrera"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TABLA */}
      {loading && carrerasPaginadas.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.03)"
        }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
          <span style={{ color: "#5A0C28", fontSize: "1.1rem" }}>Cargando carreras...</span>
        </div>
      ) : carrerasFiltradas.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
        }}>
          <i className="fas fa-clipboard-list" style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "20px", display: "block" }}></i>
          <h3 style={{ fontSize: "1.5rem", color: "#5A0C28", marginBottom: "10px" }}>No hay carreras para mostrar</h3>
        </div>
      ) : (
        <>
          <div style={{
            background: "white",
            borderRadius: "24px",
            overflow: "auto",
            boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
            border: "1px solid rgba(212,175,55,0.1)",
            marginBottom: "20px"
          }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "800px"
            }}>
              <thead>
                <tr style={{ background: "#5A0C28", color: "white" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Nombre</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Modalidad</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Estado</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {carrerasPaginadas.map((carrera, idx) => (
                  <tr
                    key={carrera.id}
                    onClick={() => handleSelectCarrera(carrera)}
                    style={{
                      background: idx % 2 === 0 ? "#fafafc" : "white",
                      cursor: "pointer",
                      borderBottom: "1px solid rgba(212,175,55,0.1)",
                      transition: "background 0.2s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                    onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? "#fafafc" : "white"}
                  >
                    <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151", fontWeight: 600 }}>
                      {carrera.nombre}
                    </td>
                    <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>
                      {carrera.modalidad}
                    </td>
                    <td style={{ padding: "16px", textAlign: "center" }}>
                      <span style={{
                        background: carrera.activa ? "#e6f7e6" : "#ffe9e9",
                        color: carrera.activa ? "#2e7d32" : "#c62828",
                        padding: "6px 16px",
                        borderRadius: "40px",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        letterSpacing: "0.5px",
                        border: `1px solid ${carrera.activa ? "#4CAF50" : "#f44336"}40`,
                        display: "inline-block"
                      }}>
                        {carrera.activa ? "ACTIVA" : "INACTIVA"}
                      </span>
                    </td>
                    <td style={{ padding: "16px", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(carrera);
                          }}
                          style={{
                            background: "#5A0C28",
                            color: "white",
                            border: "none",
                            padding: "8px 14px",
                            borderRadius: "40px",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            cursor: "pointer",
                            transition: "all 0.2s"
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#8c1d40"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "#5A0C28"; e.currentTarget.style.transform = "translateY(0)"; }}
                        >
                          <i className="fas fa-edit"></i> Editar
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(carrera.id);
                          }}
                          style={{
                            background: "#f44336",
                            color: "white",
                            border: "none",
                            padding: "8px 14px",
                            borderRadius: "40px",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            cursor: "pointer",
                            transition: "all 0.2s"
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#d32f2f"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "#f44336"; e.currentTarget.style.transform = "translateY(0)"; }}
                        >
                          <i className="fas fa-trash"></i> Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINACIÓN */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px"
          }}>
            <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                  background: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "40px",
                  padding: "8px 16px",
                  color: currentPage === 1 ? "#ccc" : "#5A0C28",
                  cursor: currentPage === 1 ? "default" : "pointer",
                  transition: "all 0.2s",
                  fontWeight: 500
                }}
                onMouseEnter={(e) => { if (currentPage !== 1) e.currentTarget.style.background = "#f5f5f5"; }}
                onMouseLeave={(e) => { if (currentPage !== 1) e.currentTarget.style.background = "white"; }}
              >
                ‹ Anterior
              </button>
              <div style={{ display: "flex", gap: "5px", margin: "0 10px" }}>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .slice(Math.max(0, currentPage - 2), Math.min(totalPages, currentPage + 3))
                  .map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: currentPage === page ? "#D4AF37" : "white",
                        color: currentPage === page ? "#5A0C28" : "#5A0C28",
                        border: currentPage === page ? "none" : "1px solid #e0e0e0",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                      onMouseEnter={(e) => {
                        if (currentPage !== page) {
                          e.currentTarget.style.background = "#f5f5f5";
                          e.currentTarget.style.borderColor = "#D4AF37";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (currentPage !== page) {
                          e.currentTarget.style.background = "white";
                          e.currentTarget.style.borderColor = "#e0e0e0";
                        }
                      }}
                    >
                      {page}
                    </button>
                  ))}
              </div>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                  background: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "40px",
                  padding: "8px 16px",
                  color: currentPage === totalPages ? "#ccc" : "#5A0C28",
                  cursor: currentPage === totalPages ? "default" : "pointer",
                  transition: "all 0.2s",
                  fontWeight: 500
                }}
                onMouseEnter={(e) => { if (currentPage !== totalPages) e.currentTarget.style.background = "#f5f5f5"; }}
                onMouseLeave={(e) => { if (currentPage !== totalPages) e.currentTarget.style.background = "white"; }}
              >
                Siguiente ›
              </button>
            </div>
            <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
              Mostrando {carrerasFiltradas.length > 0 ? startIndex + 1 : 0}-{Math.min(startIndex + ITEMS_PER_PAGE, carrerasFiltradas.length)} de {carrerasFiltradas.length}
            </span>
          </div>
        </>
      )}

      {/* MODAL DE CONFIRMACIÓN */}
      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={confirmAction}
        title={confirmTitle}
        message={confirmMessage}
        confirmText="Sí, continuar"
        cancelText="Cancelar"
        type={confirmType}
      />
    </div>
  );
}