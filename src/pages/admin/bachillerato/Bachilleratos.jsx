import { useEffect, useState } from "react";
import {
  getBachilleratos,
  marcarInscrito,
  cancelarBachillerato,
} from "../../../api/bachi.service.js";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function Bachilleratos() {
  const [bachilleratos, setBachilleratos] = useState([]);
  const [filteredBachilleratos, setFilteredBachilleratos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBachillerato, setSelectedBachillerato] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Función para obtener colores según el estado
  const getEstadoColor = (estado) => {
    switch (estado) {
      case "INSCRITO":
        return { background: "#c8e6c9", color: "#2e7d32" };
      case "CANCELADO":
        return { background: "#ffcccc", color: "#c62828" };
      case "EN_PROCESO":
        return { background: "#fff3cd", color: "#856404" };
      default:
        return { background: "#e3f2fd", color: "#1565c0" };
    }
  };

  // Cargar bachilleratos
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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  // Filtrar bachilleratos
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
          c.mensaje?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredBachilleratos(filtered);
    setCurrentPage(1); // Resetear a la primera página al filtrar
  }, [bachilleratos, statusFilter, searchTerm]);

  // Paginación
  const totalPages = Math.ceil(filteredBachilleratos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedBachilleratos = filteredBachilleratos.slice(startIndex, endIndex);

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

  const handleCancelar = async (id) => {
    if (confirm("¿Estás seguro de que deseas cancelar este bachillerato?")) {
      try {
        await cancelarBachillerato(id);
        setSuccess("Bachillerato cancelado correctamente");
        setTimeout(() => setSuccess(""), 3000);
        cargar();
        setCurrentPage(1); // Volver a la primera página después de cancelar
      } catch (e) {
        console.error("Error al cancelar:", e);
        setError("Error al cancelar bachillerato");
        setTimeout(() => setError(""), 3000);
      }
    }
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
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${bachillerato.email || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Teléfono:</strong>
          <div class="content">${bachillerato.telefono || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Estado:</strong>
          <div class="content">
            <span style="
              background: ${getEstadoColor(bachillerato.estado).background};
              color: ${getEstadoColor(bachillerato.estado).color};
              padding: 4px 12px;
              border-radius: 20px;
              font-size: 0.8rem;
              font-weight: bold;
              display: inline-block;
            ">
              ${bachillerato.estado || "EN_PROCESO"}
            </span>
          </div>
        </div>
        <div class="glossary-entry">
          <strong>curp:</strong>
          <div class="content">${bachillerato.curp || "-"}</div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      if (bachillerato.estado !== "INSCRITO") {
        const btnRevisar = document.createElement("button");
        btnRevisar.className = "btn";
        btnRevisar.innerHTML = '<i class="fas fa-check"></i> Marcar inscrito';
        btnRevisar.style.background = "#4CAF50";
        btnRevisar.style.color = "white";
        btnRevisar.style.margin = "5px";
        btnRevisar.onclick = () => handleMarcarInscrito(bachillerato.id);
        actions.appendChild(btnRevisar);
      }

      if (bachillerato.estado !== "CANCELADO") {
        const btnCancelar = document.createElement("button");
        btnCancelar.className = "btn";
        btnCancelar.innerHTML = '<i class="fas fa-times"></i> Cancelar';
        btnCancelar.style.background = "#f44336";
        btnCancelar.style.color = "white";
        btnCancelar.style.margin = "5px";
        btnCancelar.onclick = () => handleCancelar(bachillerato.id);
        actions.appendChild(btnCancelar);
      }
    }
  };

  return (
    <div>
      {/* Encabezado */}
      <div className="topline">
        <div>
          <h1>Panel de Administración — Bachilleratos</h1>
          <div className="note">
            Gestiona los bachilleratos recibidos. Marca como revisados o cancelado según sea necesario.
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn btn-revisar" onClick={cargar} title="Actualizar datos">
            <i className="fas fa-sync-alt"></i> Actualizar
          </button>
          <button className="btn btn-revisar" onClick={handleExportarExcel} title="Exportar a Excel">
            <i className="fas fa-file-excel"></i> Excel
          </button>
          <button className="btn btn-revisar" onClick={handleExportarPDF} title="Exportar a PDF">
            <i className="fas fa-file-pdf"></i> PDF
          </button>
        </div>
      </div>

      {/* Alertas */}
      {error && <div style={{ background: "#ffebee", border: "1px solid #f44336", color: "#c62828", padding: "10px", borderRadius: "8px", marginBottom: "15px" }}>{error}</div>}
      {success && <div style={{ background: "#e8f5e9", border: "1px solid #4CAF50", color: "#2e7d32", padding: "10px", borderRadius: "8px", marginBottom: "15px" }}>{success}</div>}

      {/* Filtros de estado */}
      <div className="status-controls">
        {["TODOS", "EN_PROCESO", "INSCRITO", "CANCELADO"].map((status) => (
          <button
            key={status}
            className={`status-btn ${statusFilter === status ? "active" : ""}`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Búsqueda */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar en bachilleratos..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Resetear a primera página al buscar
            }}
          />
          {searchTerm && (
            <button
              className="btn-clear-search"
              onClick={() => setSearchTerm("")}
              title="Limpiar búsqueda"
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </div>

      {/* Tabla */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
          <i className="fas fa-spinner fa-spin"></i> Cargando bachilleratos...
        </div>
      ) : (
        <>
          {/* TABLA COMPLETA SIN SCROLL HORIZONTAL */}
          <div style={{ 
            background: "white", 
            borderRadius: "8px", 
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            marginBottom: "20px"
          }}>
            <table style={{ 
              width: "100%", 
              borderCollapse: "collapse",
              tableLayout: "auto"
            }}>
              <thead>
                <tr style={{ background: "var(--azul-oscuro)", color: "white" }}>
                  <th style={{ padding: "12px", textAlign: "left", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Nombre</th>
                  <th style={{ padding: "12px", textAlign: "left", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Email</th>
                  <th style={{ padding: "12px", textAlign: "left", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Teléfono</th>
                  <th style={{ padding: "12px", textAlign: "left", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Curp</th>
                  <th style={{ padding: "12px", textAlign: "left", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Fecha Nac.</th>
                  <th style={{ padding: "12px", textAlign: "center", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Estado</th>
                  <th style={{ padding: "12px", textAlign: "center", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBachilleratos.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "30px", color: "#666" }}>
                      {searchTerm.trim() || statusFilter !== "TODOS" ? 
                        "No se encontraron bachilleratos" : 
                        "No hay bachilleratos para mostrar"}
                    </td>
                  </tr>
                ) : (
                  paginatedBachilleratos.map((bachillerato, idx) => (
                    <tr
                      key={bachillerato.id}
                      onClick={() => handleSelectBachillerato(bachillerato)}
                      style={{
                        background: idx % 2 === 0 ? "#f9f9f9" : "white",
                        cursor: "pointer",
                        borderBottom: "1px solid #eee"
                      }}
                    >
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "150px",
                        fontSize: "0.9rem"
                      }}>{bachillerato.nombreCompleto}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "150px",
                        fontSize: "0.9rem"
                      }}>{bachillerato.email}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "120px",
                        fontSize: "0.9rem"
                      }}>{bachillerato.telefono}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "150px",
                        fontSize: "0.8rem",
                        fontFamily: "monospace"
                      }}>{bachillerato.curp}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "100px",
                        fontSize: "0.9rem"
                      }}>{bachillerato.fechaNacimiento}</td>
                      <td style={{ padding: "12px", textAlign: "center" }}>
                        <span style={{
                          background: getEstadoColor(bachillerato.estado).background,
                          color: getEstadoColor(bachillerato.estado).color,
                          padding: "4px 8px",
                          fontSize: "0.75rem",
                          fontWeight: "bold",
                          display: "inline-block",
                          whiteSpace: "nowrap"
                        }}>
                          {bachillerato.estado || "EN_PROCESO"}
                        </span>
                      </td>
                      <td style={{ padding: "12px", textAlign: "center" }}>
                        <div style={{ 
                          display: "flex", 
                          gap: "5px", 
                          justifyContent: "center", 
                          flexWrap: "nowrap" 
                        }}>
                          {bachillerato.estado !== "INSCRITO" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMarcarInscrito(bachillerato.id);
                              }}
                              style={{
                                background: "#4CAF50",
                                color: "white",
                                border: "none",
                                padding: "6px 10px",
                                borderRadius: "4px",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                fontWeight: "600",
                                whiteSpace: "nowrap",
                                fontSize: "0.8rem"
                              }}
                            >
                              <i className="fas fa-check" style={{ fontSize: "0.8rem" }}></i> Inscribir
                            </button>
                          )}
                          {bachillerato.estado !== "CANCELADO" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCancelar(bachillerato.id);
                              }}
                              style={{
                                background: "#f44336",
                                color: "white",
                                border: "none",
                                padding: "6px 10px",
                                borderRadius: "4px",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                fontWeight: "600",
                                whiteSpace: "nowrap",
                                fontSize: "0.8rem"
                              }}
                            >
                              <i className="fas fa-times" style={{ fontSize: "0.8rem" }}></i> Cancelar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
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
              Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredBachilleratos.length)} de {filteredBachilleratos.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}