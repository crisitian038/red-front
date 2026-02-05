import { useState, useEffect } from "react";
import { 
  getCarrerasAdmin, 
  crearCarrera, 
  actualizarCarrera, 
  eliminarCarrera,
  cambiarEstadoCarrera 
} from "../../../api/carreras.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

export default function Carreras() {
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    modalidad: "Presencial",
    activa: true
  });
  
  const [filtroEstado, setFiltroEstado] = useState("TODAS");

  useEffect(() => {
    cargarCarreras();
  }, []);

  const cargarCarreras = async () => {
    try {
      setLoading(true);
      setError("");
      console.log("🔄 Cargando carreras...");
      
      const data = await getCarrerasAdmin();
      console.log("📋 Carreras cargadas:", data.length);
      
      const activas = data.filter(c => c.activa).length;
      const inactivas = data.filter(c => !c.activa).length;
      console.log(`📊 Estadísticas: ${activas} activas, ${inactivas} inactivas`);
      
      setCarreras(data);
    } catch (err) {
      console.error("❌ Error cargando carreras:", err);
      setError("Error al cargar carreras: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const carrerasFiltradas = carreras.filter(carrera => {
    if (filtroEstado === "TODAS") return true;
    if (filtroEstado === "ACTIVAS") return carrera.activa === true;
    if (filtroEstado === "INACTIVAS") return carrera.activa === false;
    return true;
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    
    console.log(`✏️ Campo ${name} cambiado a:`, newValue);
    
    setFormData({
      ...formData,
      [name]: newValue
    });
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

      console.log("🚀 Enviando formulario:", formData);

      if (editingId) {
        await actualizarCarrera(editingId, formData);
        setSuccess(`Carrera "${formData.nombre}" actualizada correctamente`);
      } else {
        await crearCarrera(formData);
        setSuccess(`Carrera "${formData.nombre}" creada correctamente`);
      }

      setFormData({ nombre: "", descripcion: "", modalidad: "Presencial", activa: true });
      setEditingId(null);
      setShowForm(false);
      
      await cargarCarreras();
      
    } catch (err) {
      console.error("❌ Error completo al guardar:", {
        error: err,
        response: err.response?.data,
        status: err.response?.status
      });
      const errorMsg = err.response?.data?.message || err.message || "Error al guardar carrera";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (carrera) => {
    console.log("✏️ Editando carrera:", carrera);
    console.log("📊 Campo 'activa':", carrera.activa, "(tipo:", typeof carrera.activa + ")");
    
    setFormData({
      nombre: carrera.nombre || "",
      descripcion: carrera.descripcion || "",
      modalidad: carrera.modalidad || "Presencial",
      activa: Boolean(carrera.activa)
    });
    
    setEditingId(carrera.id);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleToggleEstado = async (id, nuevoEstado) => {
    if (window.confirm(`¿Estás seguro de querer ${nuevoEstado ? 'activar' : 'desactivar'} esta carrera?`)) {
      try {
        setLoading(true);
        console.log(`🔄 Cambiando estado de carrera ${id} a: ${nuevoEstado}`);
        
        await cambiarEstadoCarrera(id, nuevoEstado);
        
        setSuccess(`Carrera ${nuevoEstado ? "activada" : "desactivada"} correctamente`);
        await cargarCarreras();
      } catch (err) {
        console.error("❌ Error cambiando estado:", err);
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
      } catch (err) {
        console.error("❌ Error eliminando carrera:", err);
        setError("Error al eliminar carrera");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    console.log("❌ Cancelando edición");
    setFormData({ nombre: "", descripcion: "", modalidad: "Presencial", activa: true });
    setEditingId(null);
    setShowForm(false);
    setError("");
    setSuccess("");
  };

  const handleExportarExcel = () => {
    try {
      const dataExport = carrerasFiltradas.map(c => ({
        Nombre: c.nombre,
        Descripción: c.descripcion,
        Modalidad: c.modalidad,
        "Activa": c.activa ? "Sí" : "No",
        "Solicitudes": c.solicitudes || 0
      }));
      exportToExcel(dataExport, `carreras_${filtroEstado.toLowerCase()}`, `Carreras (${filtroEstado})`);
    } catch (err) {
      alert("Error al exportar a Excel");
    }
  };

  const handleExportarPDF = () => {
    try {
      const dataExport = carrerasFiltradas.map(c => ({
        Nombre: c.nombre,
        Descripción: c.descripcion,
        Modalidad: c.modalidad,
        "Activa": c.activa ? "Sí" : "No",
        "Solicitudes": c.solicitudes || 0
      }));
      exportToPDF(dataExport, `carreras_${filtroEstado.toLowerCase()}`, `Reporte de Carreras (${filtroEstado})`);
    } catch (err) {
      alert("Error al exportar a PDF");
    }
  };

  const totalCarreras = carreras.length;
  const carrerasActivas = carreras.filter(c => c.activa).length;
  const carrerasInactivas = carreras.filter(c => !c.activa).length;

  return (
    <div style={{ padding: "30px" }}>
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "20px" }}>
          <i className="fas fa-graduation-cap"></i> Gestión de Carreras
        </h2>

        {error && (
          <div style={{
            background: "rgba(244, 67, 54, 0.1)",
            border: "2px solid #f44336",
            color: "#c62828",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "15px"
          }}>
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        {success && (
          <div style={{
            background: "rgba(76, 175, 80, 0.1)",
            border: "2px solid #4CAF50",
            color: "#2e7d32",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "15px"
          }}>
            <i className="fas fa-check-circle"></i> {success}
          </div>
        )}

        {/* Controles principales */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              background: "var(--azul-oscuro)",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            <i className="fas fa-plus"></i> {editingId ? "Editando..." : "Nueva Carrera"}
          </button>
          
          {/* Filtros */}
          <div style={{ display: "flex", gap: "5px", marginLeft: "20px" }}>
            <button
              onClick={() => setFiltroEstado("TODAS")}
              style={{
                background: filtroEstado === "TODAS" ? "#333" : "#eee",
                color: filtroEstado === "TODAS" ? "white" : "#333",
                padding: "10px 15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Todas ({totalCarreras})
            </button>
            <button
              onClick={() => setFiltroEstado("ACTIVAS")}
              style={{
                background: filtroEstado === "ACTIVAS" ? "#4CAF50" : "#eee",
                color: filtroEstado === "ACTIVAS" ? "white" : "#333",
                padding: "10px 15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Activas ({carrerasActivas})
            </button>
            <button
              onClick={() => setFiltroEstado("INACTIVAS")}
              style={{
                background: filtroEstado === "INACTIVAS" ? "#f44336" : "#eee",
                color: filtroEstado === "INACTIVAS" ? "white" : "#333",
                padding: "10px 15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Inactivas ({carrerasInactivas})
            </button>
          </div>
          
          {/* Botones de exportación */}
          <div style={{ marginLeft: "auto", display: "flex", gap: "10px" }}>
            <button
              onClick={handleExportarExcel}
              style={{
                background: "#4CAF50",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              <i className="fas fa-file-excel"></i> Excel
            </button>
            <button
              onClick={handleExportarPDF}
              style={{
                background: "#f44336",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              <i className="fas fa-file-pdf"></i> PDF
            </button>
            <button
              onClick={cargarCarreras}
              style={{
                background: "#2196F3",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              <i className="fas fa-sync-alt"></i> Actualizar
            </button>
          </div>
        </div>

        {/* Estadísticas */}
        <div style={{
          background: "#f5f5f5",
          padding: "10px 15px",
          borderRadius: "6px",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div>
            <strong>Mostrando:</strong> {carrerasFiltradas.length} de {totalCarreras} carreras
            <span style={{ marginLeft: "20px" }}>
              <span style={{ color: "#4CAF50" }}>Activas: {carrerasActivas}</span>
              <span style={{ marginLeft: "10px", color: "#f44336" }}>Inactivas: {carrerasInactivas}</span>
            </span>
          </div>
          <div>
            <span style={{
              background: filtroEstado === "TODAS" ? "#333" : 
                         filtroEstado === "ACTIVAS" ? "#4CAF50" : "#f44336",
              color: "white",
              padding: "5px 10px",
              borderRadius: "4px",
              fontSize: "0.9rem"
            }}>
              Filtro: {filtroEstado}
            </span>
          </div>
        </div>

        {/* Formulario */}
        {showForm && (
          <div style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "20px",
            border: "2px solid var(--azul-oscuro)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ marginTop: 0, color: "var(--azul-oscuro)" }}>
              {editingId ? "✏️ Editar Carrera" : "🆕 Nueva Carrera"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
                  Nombre *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #ddd",
                    borderRadius: "6px",
                    boxSizing: "border-box"
                  }}
                  placeholder="Ej: Ingeniería en Sistemas"
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
                  Descripción
                </label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows="4"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #ddd",
                    borderRadius: "6px",
                    boxSizing: "border-box"
                  }}
                  placeholder="Describe la carrera..."
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
                  Modalidad
                </label>
                <select
                  name="modalidad"
                  value={formData.modalidad}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #ddd",
                    borderRadius: "6px"
                  }}
                >
                  <option value="Presencial">Presencial</option>
                  <option value="En Línea">En Línea</option>
                  <option value="Híbrida">Híbrida</option>
                </select>
              </div>

              <div style={{ 
                marginBottom: "20px",
                padding: "15px",
                background: formData.activa ? "#e8f5e9" : "#ffebee",
                borderRadius: "8px",
                border: `2px solid ${formData.activa ? "#4CAF50" : "#f44336"}`
              }}>
                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    name="activa"
                    checked={formData.activa}
                    onChange={handleChange}
                    style={{
                      width: "20px",
                      height: "20px",
                      cursor: "pointer"
                    }}
                  />
                  <span style={{
                    fontWeight: "600",
                    color: formData.activa ? "#2e7d32" : "#c62828"
                  }}>
                    {formData.activa ? "✅ ACTIVA" : "❌ INACTIVA"}
                  </span>
                </label>
                <div style={{
                  fontSize: "0.9rem",
                  color: "#666",
                  marginTop: "8px",
                  marginLeft: "30px"
                }}>
                  {formData.activa 
                    ? "Esta carrera será visible para los estudiantes" 
                    : "Esta carrera NO será visible para los estudiantes"}
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: "var(--azul-oscuro)",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.6 : 1,
                    fontWeight: "600",
                    flex: 1
                  }}
                >
                  {loading ? "⏳ Guardando..." : "💾 Guardar Carrera"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{
                    background: "#999",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "600",
                    flex: 1
                  }}
                >
                  ❌ Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Tabla de Carreras */}
      <div style={{
        background: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse"
        }}>
          <thead>
            <tr style={{ background: "var(--azul-oscuro)", color: "white" }}>
              <th style={{ padding: "15px", textAlign: "left" }}>Nombre</th>
              <th style={{ padding: "15px", textAlign: "left" }}>Descripción</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Modalidad</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Estado</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Solicitudes</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && carreras.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: "40px", textAlign: "center", color: "#999" }}>
                  <i className="fas fa-spinner fa-spin" style={{ marginRight: "10px" }}></i>
                  Cargando carreras...
                </td>
              </tr>
            ) : !loading && carrerasFiltradas.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: "40px", textAlign: "center", color: "#999" }}>
                  <i className="fas fa-inbox" style={{ fontSize: "2em", marginBottom: "10px", display: "block" }}></i>
                  {filtroEstado === "TODAS" 
                    ? "No hay carreras registradas" 
                    : `No hay carreras ${filtroEstado.toLowerCase()}`}
                  <br/>
                  <button
                    onClick={() => setShowForm(true)}
                    style={{
                      background: "var(--azul-oscuro)",
                      color: "white",
                      padding: "8px 16px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      marginTop: "15px"
                    }}
                  >
                    <i className="fas fa-plus"></i> Crear primera carrera
                  </button>
                </td>
              </tr>
            ) : carrerasFiltradas.map((carrera, idx) => (
              <tr key={carrera.id} style={{
                background: idx % 2 === 0 ? "#f9f9f9" : "white",
                borderBottom: "1px solid #eee",
                opacity: carrera.activa ? 1 : 0.8
              }}>
                <td style={{ padding: "15px" }}>
                  <div style={{ fontWeight: "600" }}>{carrera.nombre}</div>
                  {!carrera.activa && (
                    <div style={{ fontSize: "0.8rem", color: "#f44336", marginTop: "3px" }}>
                      <i className="fas fa-eye-slash"></i> No visible para estudiantes
                    </div>
                  )}
                </td>
                <td style={{ padding: "15px" }}>
                  {carrera.descripcion ? (
                    <div title={carrera.descripcion}>
                      {carrera.descripcion.substring(0, 80)}
                      {carrera.descripcion.length > 80 ? "..." : ""}
                    </div>
                  ) : "-"}
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <span style={{
                    background: carrera.modalidad === "Presencial" ? "#e3f2fd" : 
                               carrera.modalidad === "En Línea" ? "#f3e5f5" : "#e8f5e9",
                    color: carrera.modalidad === "Presencial" ? "#1565c0" : 
                           carrera.modalidad === "En Línea" ? "#7b1fa2" : "#2e7d32",
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "0.85rem",
                    fontWeight: "500"
                  }}>
                    {carrera.modalidad}
                  </span>
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <button
                    onClick={() => handleToggleEstado(carrera.id, !carrera.activa)}
                    style={{
                      background: carrera.activa ? "#f44336" : "#4CAF50",
                      color: "white",
                      padding: "6px 12px",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      marginBottom: "8px",
                      width: "100px",
                      fontWeight: "600"
                    }}
                  >
                    {carrera.activa ? "❌ Desactivar" : "✅ Activar"}
                  </button>
                  <div style={{
                    background: carrera.activa ? "#c8e6c9" : "#ffcccc",
                    color: carrera.activa ? "#2e7d32" : "#c62828",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "0.85rem",
                    fontWeight: "500"
                  }}>
                    {carrera.activa ? "ACTIVA" : "INACTIVA"}
                  </div>
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <div style={{
                    fontSize: "1.2rem",
                    fontWeight: "600",
                    color: carrera.solicitudes > 0 ? "#4CAF50" : "#999"
                  }}>
                    {carrera.solicitudes || 0}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#666" }}>
                    solicitudes
                  </div>
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                    <button
                      onClick={() => handleEdit(carrera)}
                      style={{
                        background: "#FF9800",
                        color: "white",
                        padding: "6px 12px",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "500"
                      }}
                      title="Editar carrera"
                    >
                      <i className="fas fa-edit"></i> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(carrera.id)}
                      style={{
                        background: "#f44336",
                        color: "white",
                        padding: "6px 12px",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "500"
                      }}
                      title="Eliminar carrera"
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
    </div>
  );
}