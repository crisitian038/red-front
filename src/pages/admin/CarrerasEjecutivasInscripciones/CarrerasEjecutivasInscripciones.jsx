import { useEffect, useState } from "react";
import { listarCarrerasEjecutivasInscripciones, cambiarEstadoCarrerasEjecutivas, eliminarCarrerasEjecutivasInscripcion } from "../../../api/carrerasEjecutivas.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import ConfirmModal from "../../../components/ConfirmModal";

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100, "Todos"];

export default function CarrerasEjecutivasInscripciones() {
  const [inscripciones, setInscripciones] = useState([]);
  const [filteredInscripciones, setFilteredInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInscripcion, setSelectedInscripcion] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [confirmType, setConfirmType] = useState('danger');

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getEstadoColor = (estado) => {
    switch (estado) {
      case "INSCRITO":
        return { background: "#e6f7e6", color: "#2e7d32", border: "#4CAF50" };
      case "RECHAZADA":
        return { background: "#ffe9e9", color: "#c62828", border: "#f44336" };
      case "EN_PROCESO":
        return { background: "#fff8e1", color: "#b76e00", border: "#ffb300" };
      case "CANCELADA":
        return { background: "#f5f5f5", color: "#757575", border: "#9e9e9e" };
      default:
        return { background: "#e3f2fd", color: "#1565c0", border: "#2196f3" };
    }
  };

  useEffect(() => {
    cargarInscripciones();
  }, []);

  const cargarInscripciones = async () => {
    try {
      setLoading(true);
      const data = await listarCarrerasEjecutivasInscripciones();
      setInscripciones(data);
      aplicarFiltros(data);
    } catch (err) {
      setError("Error al cargar inscripciones: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    aplicarFiltros(inscripciones);
  }, [statusFilter, searchTerm]);

  const aplicarFiltros = (data) => {
    let filtered = data;

    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((i) => i.estado === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (i) =>
          i.nombreCompleto?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          i.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          i.curp?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredInscripciones(filtered);
    setCurrentPage(1);
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoCarrerasEjecutivas(id, nuevoEstado);
      setSuccess(`Estado actualizado a ${nuevoEstado}`);
      cargarInscripciones();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Error al cambiar estado: " + err.message);
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleEliminar = (inscripcion) => {
    setSelectedInscripcion(inscripcion);
    setConfirmTitle('Eliminar Inscripción');
    setConfirmMessage(`¿Estás seguro de que deseas eliminar la inscripción de ${inscripcion.nombreCompleto}?`);
    setConfirmType('danger');
    setConfirmAction(() => async () => {
      try {
        await eliminarCarrerasEjecutivasInscripcion(inscripcion.id);
        setSuccess('Inscripción eliminada correctamente');
        cargarInscripciones();
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError('Error al eliminar: ' + err.message);
        setTimeout(() => setError(""), 3000);
      }
    });
    setConfirmModalOpen(true);
  };

  const handleSelectInscripcion = (inscripcion) => {
    setSelectedInscripcion(inscripcion);
    updateSidebar(inscripcion);
  };

  const updateSidebar = (inscripcion) => {
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    const title = sidebar.querySelector(".sidebar-title");
    const subtitle = sidebar.querySelector(".sidebar-subtitle");
    const content = sidebar.querySelector(".glossary-content");
    const actions = document.getElementById("sidebar-actions");

    if (title) title.textContent = "Detalles de Inscripción (Carreras Ejecutivas)";
    if (subtitle) subtitle.textContent = inscripcion.nombreCompleto || "Sin nombre";

    if (content) {
      const estadoColor = getEstadoColor(inscripcion.estado);
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${inscripcion.email || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Teléfono:</strong>
          <div class="content">${inscripcion.telefono || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>CURP:</strong>
          <div class="content" style="font-family: monospace;">${inscripcion.curp || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Fecha Nacimiento:</strong>
          <div class="content">${inscripcion.fechaNacimiento || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Carrera:</strong>
          <div class="content">${inscripcion.carrera || "-"}</div>
        </div>
        <div class="glossary-entry" style="display: flex; align-items: center; justify-content: space-between; margin-top: 8px;">
          <strong style="color: #5A0C28;">Estado:</strong>
          <span style="
            background: ${estadoColor.background};
            color: ${estadoColor.color};
            padding: 6px 16px;
            border-radius: 40px;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            border: 1px solid ${estadoColor.border}40;
          ">
            ${inscripcion.estado}
          </span>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
    }
  };

  const perPage = itemsPerPage === "Todos" ? filteredInscripciones.length : itemsPerPage;
  const totalPages = Math.ceil(filteredInscripciones.length / perPage);
  const startIndex = (currentPage - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedData = filteredInscripciones.slice(startIndex, endIndex);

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
            Inscripciones - Carreras Ejecutivas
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
            Gestiona las inscripciones a las Carreras Ejecutivas.
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={cargarInscripciones}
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
            onClick={() => exportToExcel(filteredInscripciones, `CarrerasEjecutivas_${new Date().toISOString().split('T')[0]}`)}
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
            onClick={() => exportToPDF(filteredInscripciones, `CarrerasEjecutivas_${new Date().toISOString().split('T')[0]}`, "Reporte Carreras Ejecutivas")}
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
        {["TODOS", "EN_PROCESO", "INSCRITO", "RECHAZADA", "CANCELADA"].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            style={{
              background: statusFilter === status ? "#D4AF37" : "white",
              color: statusFilter === status ? "#5A0C28" : "#5A0C28",
              border: statusFilter === status ? "none" : "1px solid #e0e0e0",
              padding: "8px 20px",
              borderRadius: "40px",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: statusFilter === status ? "0 4px 12px rgba(212,175,55,0.3)" : "none"
            }}
            onMouseEnter={(e) => {
              if (statusFilter !== status) {
                e.currentTarget.style.background = "#f5f5f5";
                e.currentTarget.style.borderColor = "#D4AF37";
              }
            }}
            onMouseLeave={(e) => {
              if (statusFilter !== status) {
                e.currentTarget.style.background = "white";
                e.currentTarget.style.borderColor = "#e0e0e0";
              }
            }}
          >
            {status === "TODOS" ? "Todos" : status}
          </button>
        ))}
      </div>

      {/* BÚSQUEDA Y SELECTOR DE REGISTROS */}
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
            placeholder="Buscar por nombre, email o CURP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ color: "#5A0C28", fontWeight: 600, fontSize: "0.9rem" }}>Mostrar:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              const value = e.target.value;
              setItemsPerPage(value === "Todos" ? "Todos" : Number(value));
              setCurrentPage(1);
            }}
            style={{
              padding: "10px 16px",
              borderRadius: "40px",
              border: "1px solid #e0e0e0",
              background: "white",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "#5A0C28",
              outline: "none",
              cursor: "pointer"
            }}
            onFocus={(e) => { e.target.style.borderColor = "#D4AF37"; e.target.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#e0e0e0"; e.target.style.boxShadow = "none"; }}
          >
            {ITEMS_PER_PAGE_OPTIONS.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      {/* TABLA */}
      {loading ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.03)"
        }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
          <span style={{ color: "#5A0C28", fontSize: "1.1rem" }}>Cargando inscripciones...</span>
        </div>
      ) : filteredInscripciones.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
        }}>
          <i className="fas fa-clipboard-list" style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "20px", display: "block" }}></i>
          <h3 style={{ fontSize: "1.5rem", color: "#5A0C28", marginBottom: "10px" }}>No hay inscripciones para mostrar</h3>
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
              minWidth: "1000px" // Ajustado para incluir columna Carrera
            }}>
              <thead>
                <tr style={{ background: "#5A0C28", color: "white" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Nombre</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Email</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Teléfono</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>CURP</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Fecha Nac.</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Carrera</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Estado</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((inscripcion, idx) => {
                  const estadoColor = getEstadoColor(inscripcion.estado);
                  return (
                    <tr
                      key={inscripcion.id}
                      onClick={() => handleSelectInscripcion(inscripcion)}
                      style={{
                        background: idx % 2 === 0 ? "#fafafc" : "white",
                        cursor: "pointer",
                        borderBottom: "1px solid rgba(212,175,55,0.1)",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                      onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? "#fafafc" : "white"}
                    >
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{inscripcion.nombreCompleto}</td>
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{inscripcion.email}</td>
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{inscripcion.telefono}</td>
                      <td style={{ padding: "16px", fontSize: "0.85rem", fontFamily: "monospace" }}>{inscripcion.curp}</td>
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{inscripcion.fechaNacimiento}</td>
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{inscripcion.carrera}</td>
                      <td style={{ padding: "16px", textAlign: "center" }}>
                        <span style={{
                          background: estadoColor.background,
                          color: estadoColor.color,
                          padding: "6px 16px",
                          borderRadius: "40px",
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          letterSpacing: "0.5px",
                          border: `1px solid ${estadoColor.border}40`,
                          display: "inline-block",
                          whiteSpace: "nowrap"
                        }}>
                          {inscripcion.estado}
                        </span>
                      </td>
                      <td style={{ padding: "16px", textAlign: "center" }}>
                        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                          <select
                            defaultValue="cambiar"
                            onChange={(e) => {
                              e.stopPropagation();
                              if (e.target.value !== "cambiar") {
                                handleCambiarEstado(inscripcion.id, e.target.value);
                              }
                            }}
                            style={{
                              padding: "10px 32px 10px 16px",
                              borderRadius: "40px",
                              border: "1px solid rgba(212,175,55,0.3)",
                              background: "#f8f4f5",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              color: "#5A0C28",
                              outline: "none",
                              cursor: "pointer",
                              appearance: "none",
                              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='%235A0C28'><path d='M7 10l5 5 5-5z'/></svg>")`,
                              backgroundRepeat: "no-repeat",
                              backgroundPosition: "right 12px center",
                              backgroundSize: "14px",
                              transition: "all 0.2s ease",
                              boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#f0e8ea";
                              e.currentTarget.style.transform = "translateY(-2px)";
                              e.currentTarget.style.boxShadow = "0 4px 8px rgba(90,12,40,0.1)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "#f8f4f5";
                              e.currentTarget.style.transform = "translateY(0)";
                              e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.02)";
                            }}
                            onFocus={(e) => {
                              e.currentTarget.style.borderColor = "#D4AF37";
                              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.2)";
                            }}
                            onBlur={(e) => {
                              e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)";
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <option value="cambiar" disabled>Cambiar estado</option>
                            <option value="EN_PROCESO">En Proceso</option>
                            <option value="INSCRITO">Inscrito</option>
                            <option value="RECHAZADA">Rechazada</option>
                            <option value="CANCELADA">Cancelada</option>
                          </select>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEliminar(inscripcion);
                            }}
                            style={{
                              background: "#f44336",
                              color: "white",
                              border: "none",
                              padding: "10px 16px",
                              borderRadius: "40px",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              cursor: "pointer",
                              transition: "all 0.2s"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#d32f2f";
                              e.currentTarget.style.transform = "translateY(-2px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "#f44336";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                          >
                            <i className="fas fa-trash" style={{ fontSize: "0.8rem" }}></i> Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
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
              Mostrando {filteredInscripciones.length > 0 ? startIndex + 1 : 0}-{Math.min(startIndex + perPage, filteredInscripciones.length)} de {filteredInscripciones.length}
            </span>
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={confirmAction}
        title={confirmTitle}
        message={confirmMessage}
        confirmText="Sí, eliminar"
        cancelText="Cancelar"
        type={confirmType}
      />
    </div>
  );
}