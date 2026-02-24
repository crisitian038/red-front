import { useEffect, useState } from "react";
import {
  getBachilleratos,
  marcarInscrito,
  cancelarBachillerato,
} from "../../../api/bachi.service.js";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import ConfirmModal from "../../../components/ConfirmModal.jsx"; // <-- Importar el modal

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100, "Todos"];

export default function Bachilleratos() {
  const [bachilleratos, setBachilleratos] = useState([]);
  const [filteredBachilleratos, setFilteredBachilleratos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBachillerato, setSelectedBachillerato] = useState(null);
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
      case "CANCELADO":
        return { background: "#ffe9e9", color: "#c62828", border: "#f44336" };
      case "EN_PROCESO":
        return { background: "#fff8e1", color: "#b76e00", border: "#ffb300" };
      default:
        return { background: "#e3f2fd", color: "#1565c0", border: "#2196f3" };
    }
  };

  const cargar = async () => {
    try {
      setLoading(true);
      const data = await getBachilleratos();
      let bachilleratos = [];
      if (Array.isArray(data)) {
        bachilleratos = data;
      } else if (data?.content && Array.isArray(data.content)) {
        bachilleratos = data.content;
      }
      setBachilleratos(bachilleratos);
    } catch (e) {
      console.error("❌ Error cargando bachilleratos:", e);
      setBachilleratos([]);
      setError("Error al cargar bachilleratos");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  useEffect(() => {
    let filtered = bachilleratos;
    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((c) => c.estado === statusFilter);
    }
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.nombreCompleto?.toLowerCase().includes(searchLower) ||
          c.email?.toLowerCase().includes(searchLower) ||
          c.mensaje?.toLowerCase().includes(searchLower) ||
          c.curp?.toLowerCase().includes(searchLower)
      );
    }
    setFilteredBachilleratos(filtered);
    setCurrentPage(1);
  }, [bachilleratos, statusFilter, searchTerm]);

  const perPage = itemsPerPage === "Todos" ? 999999 : itemsPerPage;
  const totalPages = Math.max(1, Math.ceil(filteredBachilleratos.length / perPage));
  const startIndex = (currentPage - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedBachilleratos = filteredBachilleratos.slice(startIndex, endIndex);

  // Función para abrir el modal
  const openConfirmModal = (title, message, onConfirm, type = 'danger') => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  };

  const handleMarcarInscrito = async (id) => {
    try {
      await marcarInscrito(id);
      setSuccess("Bachillerato marcado como inscrito");
      setTimeout(() => setSuccess(""), 3000);
      cargar();
    } catch (e) {
      console.error("Error al marcar inscrito:", e);
      setError("Error al marcar como inscrito");
      setTimeout(() => setError(""), 3000);
    }
  };

  // Reemplazamos confirm por el modal
  const handleCancelar = (id) => {
    openConfirmModal(
      "Cancelar bachillerato",
      "¿Estás seguro de que deseas cancelar este bachillerato? Esta acción no se puede deshacer.",
      async () => {
        try {
          await cancelarBachillerato(id);
          setSuccess("Bachillerato cancelado correctamente");
          setTimeout(() => setSuccess(""), 3000);
          cargar();
        } catch (e) {
          console.error("Error al cancelar:", e);
          setError("Error al cancelar bachillerato");
          setTimeout(() => setError(""), 3000);
        }
      },
      "danger"
    );
  };

  const handleExportarExcel = () => {
    const dataToExport = filteredBachilleratos.map((c) => ({
      Nombre: c.nombreCompleto,
      Email: c.email,
      Teléfono: c.telefono,
      Estado: c.estado,
      Curp: c.curp,
      FechaNacimiento: c.fechaNacimiento,
      Mensaje: c.mensaje?.substring(0, 50),
      Fecha: c.fechaCreacion,
    }));
    exportToExcel(dataToExport, `Bachilleratos_${new Date().toISOString().split('T')[0]}`);
  };

  const handleExportarPDF = () => {
    const dataToExport = filteredBachilleratos.map((c) => ({
      Nombre: c.nombreCompleto,
      Email: c.email,
      Teléfono: c.telefono,
      Estado: c.estado,
      Curp: c.curp,
      FechaNacimiento: c.fechaNacimiento,
      Mensaje: c.mensaje?.substring(0, 50),
    }));
    exportToPDF(dataToExport, `Bachilleratos_${new Date().toISOString().split('T')[0]}`, "Reporte de Bachilleratos");
  };

  const handleSelectBachillerato = (bachillerato) => {
    setSelectedBachillerato(bachillerato);
    updateSidebar(bachillerato);
  };

  const updateSidebar = (bachillerato) => {
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    const title = sidebar.querySelector(".sidebar-title");
    const subtitle = sidebar.querySelector(".sidebar-subtitle");
    const content = sidebar.querySelector(".glossary-content");
    const actions = document.getElementById("sidebar-actions");

    if (title) title.textContent = "Detalles de bachillerato";
    if (subtitle) subtitle.textContent = bachillerato.nombreCompleto || "Sin nombre";

    if (content) {
      const estadoColor = getEstadoColor(bachillerato.estado);
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${bachillerato.email || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Teléfono:</strong>
          <div class="content">${bachillerato.telefono || "-"}</div>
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
            ${bachillerato.estado || "EN_PROCESO"}
          </span>
        </div>
        <div class="glossary-entry">
          <strong>CURP:</strong>
          <div class="content" style="font-family: monospace;">${bachillerato.curp || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Fecha de nacimiento:</strong>
          <div class="content">${bachillerato.fechaNacimiento || "-"}</div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      if (bachillerato.estado !== "INSCRITO") {
        const btnInscribir = document.createElement("button");
        btnInscribir.className = "btn";
        btnInscribir.innerHTML = '<i class="fas fa-check"></i> Marcar inscrito';
        btnInscribir.style.background = "#4CAF50";
        btnInscribir.style.color = "white";
        btnInscribir.style.border = "none";
        btnInscribir.style.padding = "10px 18px";
        btnInscribir.style.borderRadius = "40px";
        btnInscribir.style.fontWeight = "600";
        btnInscribir.style.cursor = "pointer";
        btnInscribir.style.transition = "all 0.2s";
        btnInscribir.onmouseenter = (e) => { e.target.style.background = "#43a047"; e.target.style.transform = "translateY(-2px)"; };
        btnInscribir.onmouseleave = (e) => { e.target.style.background = "#4CAF50"; e.target.style.transform = "translateY(0)"; };
        btnInscribir.onclick = () => handleMarcarInscrito(bachillerato.id);
        actions.appendChild(btnInscribir);
      }
      if (bachillerato.estado !== "CANCELADO") {
        const btnCancelar = document.createElement("button");
        btnCancelar.className = "btn";
        btnCancelar.innerHTML = '<i class="fas fa-times"></i> Cancelar';
        btnCancelar.style.background = "#f44336";
        btnCancelar.style.color = "white";
        btnCancelar.style.border = "none";
        btnCancelar.style.padding = "10px 18px";
        btnCancelar.style.borderRadius = "40px";
        btnCancelar.style.fontWeight = "600";
        btnCancelar.style.cursor = "pointer";
        btnCancelar.style.transition = "all 0.2s";
        btnCancelar.onmouseenter = (e) => { e.target.style.background = "#d32f2f"; e.target.style.transform = "translateY(-2px)"; };
        btnCancelar.onmouseleave = (e) => { e.target.style.background = "#f44336"; e.target.style.transform = "translateY(0)"; };
        btnCancelar.onclick = () => handleCancelar(bachillerato.id);
        actions.appendChild(btnCancelar);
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
            Panel de Administración — Bachilleratos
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
            Gestiona los bachilleratos recibidos. Marca como inscritos o cancela según sea necesario.
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={cargar}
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
        {["TODOS", "EN_PROCESO", "INSCRITO", "CANCELADO"].map((status) => (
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

      {/* BÚSQUEDA Y SELECTOR DE REGISTROS POR PÁGINA */}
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
            placeholder="Buscar por nombre, email, CURP o mensaje..."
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

      {/* TABLA CON SCROLL HORIZONTAL */}
      {loading ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.03)"
        }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
          <span style={{ color: "#5A0C28", fontSize: "1.1rem" }}>Cargando bachilleratos...</span>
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
                minWidth: "1100px"
              }}>
                <thead>
                  <tr style={{ background: "#5A0C28", color: "white" }}>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Nombre</th>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Email</th>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Teléfono</th>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>CURP</th>
                    <th style={{ padding: "14px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Fecha Nac.</th>
                    <th style={{ padding: "14px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Estado</th>
                    <th style={{ padding: "14px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedBachilleratos.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                        {searchTerm.trim() || statusFilter !== "TODOS" ? "No se encontraron bachilleratos" : "No hay bachilleratos para mostrar"}
                      </td>
                    </tr>
                  ) : (
                    paginatedBachilleratos.map((bachillerato, idx) => {
                      const estadoColor = getEstadoColor(bachillerato.estado);
                      return (
                        <tr
                          key={bachillerato.id}
                          onClick={() => handleSelectBachillerato(bachillerato)}
                          style={{
                            background: idx % 2 === 0 ? "#fafafc" : "white",
                            cursor: "pointer",
                            borderBottom: "1px solid rgba(212,175,55,0.1)",
                            transition: "background 0.2s"
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                          onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? "#fafafc" : "white"}
                        >
                          <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{bachillerato.nombreCompleto}</td>
                          <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{bachillerato.email}</td>
                          <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{bachillerato.telefono}</td>
                          <td style={{ padding: "14px", fontSize: "0.8rem", fontFamily: "monospace", whiteSpace: "nowrap" }}>{bachillerato.curp}</td>
                          <td style={{ padding: "14px", fontSize: "0.95rem", color: "#374151", whiteSpace: "nowrap" }}>{bachillerato.fechaNacimiento}</td>
                          <td style={{ padding: "14px", textAlign: "center" }}>
                            <span style={{
                              background: estadoColor.background,
                              color: estadoColor.color,
                              padding: "6px 12px",
                              borderRadius: "40px",
                              fontSize: "0.8rem",
                              fontWeight: 700,
                              letterSpacing: "0.5px",
                              border: `1px solid ${estadoColor.border}40`,
                              display: "inline-block",
                              whiteSpace: "nowrap"
                            }}>
                              {bachillerato.estado || "EN_PROCESO"}
                            </span>
                          </td>
                          <td style={{ padding: "14px", textAlign: "center" }}>
                            <div style={{ display: "flex", gap: "6px", justifyContent: "center", flexWrap: "nowrap" }}>
                              {bachillerato.estado !== "INSCRITO" && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleMarcarInscrito(bachillerato.id); }}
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
                                  <i className="fas fa-check" style={{ fontSize: "0.7rem" }}></i> Inscribir
                                </button>
                              )}
                              {bachillerato.estado !== "CANCELADO" && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleCancelar(bachillerato.id); }}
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
                                  <i className="fas fa-times" style={{ fontSize: "0.7rem" }}></i> Cancelar
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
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
              Mostrando {filteredBachilleratos.length === 0 ? 0 : startIndex + 1}-
              {Math.min(startIndex + perPage, filteredBachilleratos.length)} de {filteredBachilleratos.length}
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
        confirmText="Sí, cancelar"
        cancelText="No, volver"
        type={confirmType}
      />
    </div>
  );
}