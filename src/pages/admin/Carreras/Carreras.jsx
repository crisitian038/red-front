import { useState, useEffect } from "react";
import {
  getCarrerasAdmin,
  crearCarrera,
  actualizarCarrera,
  eliminarCarrera,
  cambiarEstadoCarrera
} from "../../../api/carreras.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function Carreras() {
  // --- ESTADOS ORIGINALES ---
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
    modalidad: "Presencial",
    activa: true
  });
  const [filtroEstado, setFiltroEstado] = useState("TODAS");
  const [currentPage, setCurrentPage] = useState(1);

  // --- ESTADO NUEVO (SIDEBAR) ---
  const [selectedCarrera, setSelectedCarrera] = useState(null);

  useEffect(() => {
    cargarCarreras();
  }, []);

  // --- LÓGICA DE CARGA ORIGINAL ---
  const cargarCarreras = async () => {
    try {
      setLoading(true);
      setError("");
      console.log("🔄 Cargando carreras...");
      const data = await getCarrerasAdmin();
      console.log("📋 Carreras cargadas:", data.length);
      setCarreras(data);
    } catch (err) {
      console.error("❌ Error cargando carreras:", err);
      setError("Error al cargar carreras: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  // MODIFICADO: Incluir filtro por búsqueda
  const carrerasFiltradas = carreras.filter(carrera => {
    // Filtro por estado
    const pasaFiltroEstado = 
      filtroEstado === "TODAS" ||
      (filtroEstado === "ACTIVAS" && carrera.activa === true) ||
      (filtroEstado === "INACTIVAS" && carrera.activa === false);

    // Filtro por búsqueda (si hay término de búsqueda)
    const pasaFiltroBusqueda = 
      !searchTerm.trim() ||
      carrera.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carrera.descripcion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carrera.modalidad?.toLowerCase().includes(searchTerm.toLowerCase());

    return pasaFiltroEstado && pasaFiltroBusqueda;
  });

  // --- PAGINACIÓN ---
  const totalPages = Math.ceil(carrerasFiltradas.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const carrerasPaginadas = carrerasFiltradas.slice(startIndex, endIndex);

  // --- MANEJADORES DE EVENTOS ORIGINALES ---
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    console.log(`✏️ Campo ${name} cambiado a:`, newValue);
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
        await actualizarCarrera(editingId, formData);
        setSuccess(`Carrera "${formData.nombre}" actualizada correctamente`);
      } else {
        await crearCarrera(formData);
        setSuccess(`Carrera "${formData.nombre}" creada correctamente`);
      }
      handleCancel();
      await cargarCarreras();
      setCurrentPage(1); // Volver a la primera página después de guardar
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Error al guardar carrera";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (carrera) => {
    setFormData({
      nombre: carrera.nombre || "",
      descripcion: carrera.descripcion || "",
      modalidad: carrera.modalidad || "Presencial",
      activa: Boolean(carrera.activa)
    });
    setEditingId(carrera.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleEstado = async (id, nuevoEstado) => {
    if (window.confirm(`¿Estás seguro de querer ${nuevoEstado ? 'activar' : 'desactivar'} esta carrera?`)) {
      try {
        setLoading(true);
        await cambiarEstadoCarrera(id, nuevoEstado);
        setSuccess(`Carrera ${nuevoEstado ? "activada" : "desactivada"} correctamente`);
        await cargarCarreras();
      } catch (err) {
        setError("Error al cambiar estado de la carrera");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta carrera?")) {
      try {
        setLoading(true);
        await eliminarCarrera(id);
        setSuccess("Carrera eliminada correctamente");
        await cargarCarreras();
        setCurrentPage(1); // Volver a la primera página después de eliminar
      } catch (err) {
        setError("Error al eliminar carrera");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ nombre: "", descripcion: "", modalidad: "Presencial", activa: true });
    setEditingId(null);
    setShowForm(false);
  };

  // --- LÓGICA DE EXPORTACIÓN ---
  const getExportData = () => carrerasFiltradas.map(c => ({
    Nombre: c.nombre,
    Descripción: c.descripcion,
    Modalidad: c.modalidad,
    "Activa": c.activa ? "Sí" : "No",
    "Solicitudes": c.solicitudes || 0
  }));

  const handleExportarExcel = () => exportToExcel(getExportData(), `carreras`, `Carreras`);
  const handleExportarPDF = () => exportToPDF(getExportData(), `carreras`, `Reporte de Carreras`);

  // --- LÓGICA DE SIDEBAR (NUEVA) ---
  const handleSelectCarrera = (carrera) => {
    setSelectedCarrera(carrera);
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    sidebar.querySelector(".sidebar-title").textContent = "Detalle de Carrera";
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
      <div class="glossary-entry">
        <strong>Estado actual:</strong>
        <div class="content">
          <span style="color: ${carrera.activa ? '#2e7d32' : '#c62828'}; font-weight: bold;">
            ${carrera.activa ? "ACTIVA" : "INACTIVA"}
          </span>
        </div>
      </div>
      <div class="glossary-entry">
        <strong>Solicitudes recibidas:</strong>
        <div class="content" style="font-size: 1.5rem; font-weight: bold;">${carrera.solicitudes || 0}</div>
      </div>
    `;
  };

  const totalCarreras = carreras.length;
  const carrerasActivas = carreras.filter(c => c.activa).length;
  const carrerasInactivas = carreras.filter(c => !c.activa).length;

  return (
    <div>
      <div className="topline">
        <div>
          <h1>
            Panel de Administración — Carreras
          </h1>
          <div className="note">
            gestiona las carreras disponibles para los alumnos.
          </div>
        </div> 
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn btn-revisar" onClick={() => 
            setShowForm(!showForm)
            } style={{background:"var(--azul-oscuro)", color:"white", display: "flex", alignItems: "center",}} >
            <i className={`fas fa-${editingId ? "times" : "plus"}`}></i> {editingId ? "Cerrar" : "Nueva carrera"}
          </button>
          <button className="btn btn-revisar" onClick={cargarCarreras} ><i className="fas fa-sync-alt"></i>Actualizar</button>
          <button className="btn btn-revisar" onClick={handleExportarExcel}><i className="fas fa-file-excel"></i> Excel</button>
          <button className="btn btn-revisar" onClick={handleExportarPDF}><i className="fas fa-file-pdf"></i> PDF</button>
        </div>
      </div>
      {/* ALERTAS */}
        {error && <div style={{ background: "rgba(244,67,54,0.1)", border: "2px solid #f44336", color: "#c62828", padding: "15px", borderRadius: "8px", marginBottom: "15px" }}>{error}</div>}
        {success && <div style={{ background: "rgba(76,175,80,0.1)", border: "2px solid #4CAF50", color: "#2e7d32", padding: "15px", borderRadius: "8px", marginBottom: "15px" }}>{success}</div>}
      {/* CONTROLES */}

      <div className="status-controls">
        {["TODAS", "ACTIVAS", "INACTIVAS"].map(f => (
          <button className={`status-btn ${filtroEstado === f ? "active" : ""}`} key={f} onClick={() => {
            setFiltroEstado(f);
            setCurrentPage(1); // Resetear a primera página al cambiar filtro
          }} >
            {f} ({f === "TODAS" ? totalCarreras : f === "ACTIVAS" ? carrerasActivas : carrerasInactivas})
          </button>
        ))}
      </div>

      {/* FORMULARIO */}
      {showForm && (
        <div style={{ background: "white", padding: "20px", borderRadius: "8px", border: "2px solid var(--azul-oscuro)", marginBottom: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <form onSubmit={handleSubmit}>
            <label style={{fontWeight: "600"}}>Nombre de la Carrera *</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "6px", border: "1px solid #ddd" }} placeholder="Nombre de la carrera *" />

            <label style={{fontWeight: "600"}}>Descripción corta *</label>
            <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} rows="3" style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "6px", border: "1px solid #ddd" }} placeholder="Descripción..." />

            <label style={{fontWeight: "600"}}>Modalidad *</label>
            <select name="modalidad" value={formData.modalidad} onChange={handleChange} style={{ width: "100%", padding: "10px", marginBottom: "15px" }}>
              <option value="Presencial">Presencial</option>
              <option value="En Línea">En Línea</option>
              <option value="Híbrida">Híbrida</option>
            </select>
            <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", padding: "10px", background: "#f5f5f5", borderRadius: "6px"}}>    
              <input type="checkbox" name="activa" checked={formData.activa} onChange={handleChange} style={{ width: "18px", height: "18px" }} />
              <span style={{fontWeight:"600"}}>Carrera Activa (Visible para alumnos)</span>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" disabled={loading} style={{ background: "var(--azul-oscuro)", color: "white", padding: "12px", border: "none", borderRadius: "6px", flex: 1, cursor: "pointer" }}>{loading ? "Guardando..." : "Guardar Carrera"}</button>
              <button type="button" onClick={handleCancel} style={{ background: "#999", color: "white", padding: "12px", border: "none", borderRadius: "6px", flex: 1, cursor: "pointer" }}>Cancelar</button>
            </div>
          </form>
        </div>
      )}

      {/* Búsqueda */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", alignItems: "center" }}>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar carreras por nombre, descripción o modalidad..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Resetear a primera página al buscar
          }}
          style={{
            flex: 1,
            padding: "14px 16px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "16px",
            height: "48px",
            minWidth: "300px"
          }}
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            style={{
              background: "#999",
              color: "white",
              border: "none",
              padding: "14px 16px",
              borderRadius: "8px",
              cursor: "pointer",
              height: "48px"
            }}
            title="Limpiar búsqueda"
          >
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>

      {/* TABLA */}
      <div style={{ background: "white", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--azul-oscuro)", color: "white" }}>
              <th style={{ padding: "15px", textAlign: "left" }}>Nombre</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Modalidad</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Solicitudes</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Estado</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {carrerasPaginadas.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: "30px", textAlign: "center", color: "#666" }}>
                  {searchTerm.trim() || filtroEstado !== "TODAS" ? 
                    `No se encontraron carreras` : 
                    "No hay carreras para mostrar"}
                </td>
              </tr>
            ) : (
              carrerasPaginadas.map((carrera, idx) => (
                <tr
                  key={carrera.id}
                  onClick={() => handleSelectCarrera(carrera)}
                  style={{
                    background: idx % 2 === 0 ? "#f9f9f9" : "white",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee"
                  }}
                >
                  <td style={{ padding: "15px" }}><strong>{carrera.nombre}</strong></td>
                  <td style={{ padding: "15px", textAlign: "center" }}>{carrera.modalidad}</td>
                  <td style={{ padding: "15px", textAlign: "center", fontWeight: "bold" }}>{carrera.solicitudes || 0}</td>
                  <td style={{ padding: "15px", textAlign: "center" }}>
                    <span style={{ background: carrera.activa ? "#c8e6c9" : "#ffcccc", color: carrera.activa ? "#2e7d32" : "#c62828", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem", fontWeight: "bold" }}>
                      {carrera.activa ? "ACTIVA" : "INACTIVA"}
                    </span>
                  </td>
                  <td style={{ padding: "15px", textAlign: "center" }}>
                    <div style={{ display: "flex", gap: "5px", justifyContent: "center" }}>
                      <button className="btn btn-editar" onClick={(e) => { e.stopPropagation(); handleEdit(carrera); }} ><i className="fas fa-edit"></i>editar </button>
                      <button className="btn btn-desactivar" onClick={(e) => { e.stopPropagation(); handleDelete(carrera.id); }} ><i className="fas fa-ban"></i> Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINACIÓN */}
      <div className="pagination">
        <button
          className="pagination-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          ‹ Anterior
        </button>
        <div className="pagination-numbers">
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .slice(
              Math.max(0, currentPage - 2),
              Math.min(totalPages, currentPage + 3)
            )
            .map((page) => (
              <button
                key={page}
                className={`page-number ${currentPage === page ? "active" : ""}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
        </div>
        <button
          className="pagination-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Siguiente ›
        </button>
        <span className="pagination-info">
          Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, carrerasFiltradas.length)} de {carrerasFiltradas.length}
        </span>
      </div>
    </div>
  );
}