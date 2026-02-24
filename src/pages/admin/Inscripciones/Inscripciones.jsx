import { useEffect, useState } from "react";
import {
  getInscripciones,
  aprobarInscripcion,
  rechazarInscripcion
} from "../../../api/inscripciones.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import ConfirmModal from "../../../components/ConfirmModal";

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100, "Todos"];

export default function Inscripciones() {
  const [inscripciones, setInscripciones] = useState([]);
  const [filteredInscripciones, setFilteredInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [tab, setTab] = useState("TODOS"); // TODOS | BACHILLERATO | INGLES | EJECUTIVAS
  const [selectedInscripcion, setSelectedInscripcion] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Estados para el modal de confirmación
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

  const cargarInscripciones = async () => {
    try {
      setLoading(true);
      const data = await getInscripciones();
      setInscripciones(data);
    } catch (e) {
      console.error("Error cargando inscripciones:", e);
      setError("Error al cargar inscripciones");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarInscripciones();
  }, []);

  // Filtrar inscripciones
  useEffect(() => {
    let filtered = inscripciones;

    // Filtrar por pestaña (programaTipo)
    if (tab !== "TODOS") {
      const mapTab = {
        BACHILLERATO: "bachillerato",
        INGLES: "ingles",
        EJECUTIVAS: "carreras_ejecutivas",
      };
      const tipo = mapTab[tab];
      filtered = filtered.filter((i) => i.programaTipo === tipo);
    }

    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((i) => i.estado === statusFilter);
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (i) =>
          i.nombreCompleto?.toLowerCase().includes(searchLower) ||
          i.email?.toLowerCase().includes(searchLower) ||
          i.carrera?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredInscripciones(filtered);
    setCurrentPage(1);
  }, [inscripciones, statusFilter, searchTerm]);

  // Calcular items por página
  const perPage = itemsPerPage === "Todos" ? 999999 : itemsPerPage;
  const totalPages = Math.max(1, Math.ceil(filteredInscripciones.length / perPage));
  const startIndex = (currentPage - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedInscripciones = filteredInscripciones.slice(startIndex, endIndex);

  // Función para abrir el modal
  const openConfirmModal = (title, message, onConfirm, type = 'danger') => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  };

  const handleAprobar = (id) => {
    openConfirmModal(
      "Aprobar inscripción",
      "¿Estás seguro de que deseas aprobar esta inscripción?",
      async () => {
        try {
          await aprobarInscripcion(id);
          setSuccess("Inscripción aprobada correctamente");
          setTimeout(() => setSuccess(""), 3000);
          cargarInscripciones();
        } catch (e) {
          console.error("Error:", e);
          setError("Error al aprobar inscripción");
          setTimeout(() => setError(""), 3000);
        }
      },
      "success"
    );
  };

  const handleRechazar = (id) => {
    openConfirmModal(
      "Rechazar inscripción",
      "¿Estás seguro de que deseas rechazar esta inscripción?",
      async () => {
        try {
          await rechazarInscripcion(id);
          setSuccess("Inscripción rechazada correctamente");
          setTimeout(() => setSuccess(""), 3000);
          cargarInscripciones();
        } catch (e) {
          console.error("Error:", e);
          setError("Error al rechazar inscripción");
          setTimeout(() => setError(""), 3000);
        }
      },
      "danger"
    );
  };

  const handleExportarExcel = () => {
    const dataToExport = filteredInscripciones.map((i) => ({
      Nombre: i.nombreCompleto,
      Email: i.email,
      Carrera: i.carrera,
      Estado: i.estado,
      Teléfono: i.telefono,
      Fecha: i.fechaCreacion,
    }));
    exportToExcel(dataToExport, `Inscripciones_${new Date().toISOString().split('T')[0]}`);
  };

  const handleExportarPDF = () => {
    const dataToExport = filteredInscripciones.map((i) => ({
      Nombre: i.nombreCompleto,
      Email: i.email,
      Carrera: i.carrera,
      Estado: i.estado,
      Teléfono: i.telefono,
      Fecha: i.fechaCreacion,
    }));
    exportToPDF(dataToExport, `Inscripciones_${new Date().toISOString().split('T')[0]}`, "Reporte de Inscripciones");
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

    if (title) title.textContent = "Detalles de Inscripción";
    if (subtitle) subtitle.textContent = inscripcion.nombreCompleto || "Sin nombre";

    if (content) {
      const estadoColor = getEstadoColor(inscripcion.estado);
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${inscripcion.email || "-"}</div>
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
            ${inscripcion.estado || "PENDIENTE"}
          </span>
        </div>
        <div class="glossary-entry">
          <strong>Teléfono:</strong>
          <div class="content">${inscripcion.telefono || "-"}</div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";

      // Botón Aprobar visible si NO está INSCRITO (es decir, en EN_PROCESO, RECHAZADA, CANCELADA)
      if (inscripcion.estado !== "INSCRITO") {
        const btnAprobar = document.createElement("button");
        btnAprobar.className = "btn";
        btnAprobar.innerHTML = '<i class="fas fa-check"></i> Aprobar';
        btnAprobar.style.background = "#4CAF50";
        btnAprobar.style.color = "white";
        btnAprobar.style.border = "none";
        btnAprobar.style.padding = "10px 18px";
        btnAprobar.style.borderRadius = "40px";
        btnAprobar.style.fontWeight = "600";
        btnAprobar.style.cursor = "pointer";
        btnAprobar.style.transition = "all 0.2s";
        btnAprobar.onmouseenter = (e) => { e.target.style.background = "#43a047"; e.target.style.transform = "translateY(-2px)"; };
        btnAprobar.onmouseleave = (e) => { e.target.style.background = "#4CAF50"; e.target.style.transform = "translateY(0)"; };
        btnAprobar.onclick = () => handleAprobar(inscripcion.id);
        actions.appendChild(btnAprobar);
      }

      // Botón Rechazar visible solo en EN_PROCESO o INSCRITO
      if (inscripcion.estado === "EN_PROCESO" || inscripcion.estado === "INSCRITO") {
        const btnRechazar = document.createElement("button");
        btnRechazar.className = "btn";
        btnRechazar.innerHTML = '<i class="fas fa-times"></i> Rechazar';
        btnRechazar.style.background = "#f44336";
        btnRechazar.style.color = "white";
        btnRechazar.style.border = "none";
        btnRechazar.style.padding = "10px 18px";
        btnRechazar.style.borderRadius = "40px";
        btnRechazar.style.fontWeight = "600";
        btnRechazar.style.cursor = "pointer";
        btnRechazar.style.transition = "all 0.2s";
        btnRechazar.onmouseenter = (e) => { e.target.style.background = "#d32f2f"; e.target.style.transform = "translateY(-2px)"; };
        btnRechazar.onmouseleave = (e) => { e.target.style.background = "#f44336"; e.target.style.transform = "translateY(0)"; };
        btnRechazar.onclick = () => handleRechazar(inscripcion.id);
        actions.appendChild(btnRechazar);
      }
    }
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
            Panel de Administración — Inscripciones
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
            Gestiona el estado de todas las inscripciones recibidas.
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
        {["TODOS", "EN_PROCESO", "INSCRITO", "CANCELADA"].map((status) => (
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
            {status}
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
            placeholder="Buscar por nombre, email o carrera..."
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
      ) : paginatedInscripciones.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
          color: "#6b7280"
        }}>
          <i className="fas fa-clipboard-list" style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
          <h3 style={{ color: "#5A0C28", marginBottom: "10px" }}>No hay inscripciones para mostrar</h3>
          <p>Intenta con otros filtros o términos de búsqueda</p>
        </div>
      ) : (
        <>
          <div style={{
            background: "white",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
            border: "1px solid rgba(212,175,55,0.1)",
            marginBottom: "20px"
          }}>
            <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "900px"
              }}>
                <thead>
                  <tr style={{ background: "#5A0C28", color: "white" }}>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Nombre</th>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Email</th>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Carrera</th>
                    <th style={{ padding: "14px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Estado</th>
                    <th style={{ padding: "14px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedInscripciones.map((inscripcion, idx) => {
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
                        <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{inscripcion.nombreCompleto}</td>
                        <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{inscripcion.email}</td>
                        <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{inscripcion.carrera}</td>
                        <td style={{ padding: "14px", textAlign: "center" }}>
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
                            {inscripcion.estado || "PENDIENTE"}
                          </span>
                        </td>
                        <td style={{ padding: "14px", textAlign: "center" }}>
                          <div style={{ display: "flex", gap: "6px", justifyContent: "center", flexWrap: "nowrap" }}>
                            {/* Botón Aprobar visible si NO está INSCRITO */}
                            {inscripcion.estado !== "INSCRITO" && (
                              <button
                                onClick={(e) => { e.stopPropagation(); handleAprobar(inscripcion.id); }}
                                style={{
                                  background: "#4CAF50",
                                  color: "white",
                                  border: "none",
                                  padding: "6px 12px",
                                  borderRadius: "40px",
                                  fontSize: "0.75rem",
                                  fontWeight: 600,
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  cursor: "pointer",
                                  transition: "all 0.2s",
                                  whiteSpace: "nowrap"
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#43a047"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "#4CAF50"; e.currentTarget.style.transform = "translateY(0)"; }}
                              >
                                <i className="fas fa-check" style={{ fontSize: "0.7rem" }}></i> Aprobar
                              </button>
                            )}
                            {/* Botón Rechazar solo en EN_PROCESO o INSCRITO */}
                            {(inscripcion.estado === "EN_PROCESO" || inscripcion.estado === "INSCRITO") && (
                              <button
                                onClick={(e) => { e.stopPropagation(); handleRechazar(inscripcion.id); }}
                                style={{
                                  background: "#f44336",
                                  color: "white",
                                  border: "none",
                                  padding: "6px 12px",
                                  borderRadius: "40px",
                                  fontSize: "0.75rem",
                                  fontWeight: 600,
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  cursor: "pointer",
                                  transition: "all 0.2s",
                                  whiteSpace: "nowrap"
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#d32f2f"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "#f44336"; e.currentTarget.style.transform = "translateY(0)"; }}
                              >
                                <i className="fas fa-times" style={{ fontSize: "0.7rem" }}></i> Rechazar
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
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
              Mostrando {filteredInscripciones.length === 0 ? 0 : startIndex + 1}-
              {Math.min(startIndex + perPage, filteredInscripciones.length)} de {filteredInscripciones.length}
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
        confirmText="Sí, continuar"
        cancelText="Cancelar"
        type={confirmType}
      />
    </div>
  );
}