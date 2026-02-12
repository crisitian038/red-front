import { useEffect, useState } from "react";
import {
  getContactos,
  marcarRevisado,
  deshabilitarContacto,
} from "../../../api/contactos.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function Contactos() {
  const [contactos, setContactos] = useState([]);
  const [filteredContactos, setFilteredContactos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContacto, setSelectedContacto] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Función para obtener colores según el estado
  const getEstadoColor = (estado) => {
    switch (estado) {
      case "REVISADA":
        return { background: "#c8e6c9", color: "#2e7d32" };
      case "DESHABILITADA":
        return { background: "#ffcccc", color: "#c62828" };
      case "PENDIENTE":
        return { background: "#fff3cd", color: "#856404" };
      default:
        return { background: "#e3f2fd", color: "#1565c0" };
    }
  };

  // Cargar contactos
  const cargar = async () => {
    try {
      setLoading(true);
      const data = await getContactos();
      
      let contactos = [];
      if (Array.isArray(data)) {
        contactos = data;
      } else if (data?.content && Array.isArray(data.content)) {
        contactos = data.content;
      }
      
      setContactos(contactos);
    } catch (e) {
      console.error("❌ Error cargando contactos:", e);
      setContactos([]);
      setError("Error al cargar contactos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  // Filtrar contactos
  useEffect(() => {
    let filtered = contactos;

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

    setFilteredContactos(filtered);
    setCurrentPage(1); // Resetear a la primera página al filtrar
  }, [contactos, statusFilter, searchTerm]);

  // Paginación
  const totalPages = Math.ceil(filteredContactos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedContactos = filteredContactos.slice(startIndex, endIndex);

  const handleMarcarRevisado = async (id) => {
    try {
      await marcarRevisado(id);
      setSuccess("Contacto marcado como revisado");
      setTimeout(() => setSuccess(""), 3000);
      cargar();
    } catch (e) {
      console.error("Error al marcar revisado:", e);
      setError("Error al marcar como revisado");
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleDeshabilitar = async (id) => {
    if (confirm("¿Estás seguro de que deseas deshabilitar este contacto?")) {
      try {
        await deshabilitarContacto(id);
        setSuccess("Contacto deshabilitado correctamente");
        setTimeout(() => setSuccess(""), 3000);
        cargar();
        setCurrentPage(1); // Volver a la primera página después de deshabilitar
      } catch (e) {
        console.error("Error al deshabilitar:", e);
        setError("Error al deshabilitar contacto");
        setTimeout(() => setError(""), 3000);
      }
    }
  };

  const handleExportarExcel = () => {
    const dataToExport = filteredContactos.map((c) => ({
      Nombre: c.nombreCompleto,
      Email: c.email,
      Teléfono: c.telefono,
      Estado: c.estado || "PENDIENTE",
      Mensaje: c.mensaje?.substring(0, 100),
      Fecha: c.fechaCreacion,
    }));
    exportToExcel(dataToExport, `Contactos_${new Date().toISOString().split('T')[0]}`);
  };

  const handleExportarPDF = () => {
    const dataToExport = filteredContactos.map((c) => ({
      Nombre: c.nombreCompleto,
      Email: c.email,
      Teléfono: c.telefono,
      Estado: c.estado || "PENDIENTE",
      Mensaje: c.mensaje?.substring(0, 100),
      Fecha: c.fechaCreacion,
    }));
    exportToPDF(dataToExport, `Contactos_${new Date().toISOString().split('T')[0]}`, "Reporte de Contactos");
  };

  const handleSelectContacto = (contacto) => {
    setSelectedContacto(contacto);
    updateSidebar(contacto);
  };

  const updateSidebar = (contacto) => {
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    const title = sidebar.querySelector(".sidebar-title");
    const subtitle = sidebar.querySelector(".sidebar-subtitle");
    const content = sidebar.querySelector(".glossary-content");
    const actions = document.getElementById("sidebar-actions");

    if (title) title.textContent = "Detalles de contacto";
    if (subtitle) subtitle.textContent = contacto.nombreCompleto || "Sin nombre";

    if (content) {
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${contacto.email || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Teléfono:</strong>
          <div class="content">${contacto.telefono || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Estado:</strong>
          <div class="content">
            <span style="
              background: ${getEstadoColor(contacto.estado).background};
              color: ${getEstadoColor(contacto.estado).color};
              padding: 4px 12px;
              border-radius: 20px;
              font-size: 0.8rem;
              font-weight: bold;
              display: inline-block;
            ">
              ${contacto.estado || "PENDIENTE"}
            </span>
          </div>
        </div>
        <div class="glossary-entry">
          <strong>Mensaje:</strong>
          <div class="content" style="white-space: pre-wrap; max-height: 200px; overflow-y: auto;">${contacto.mensaje || "-"}</div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      if (contacto.estado !== "REVISADA") {
        const btnRevisar = document.createElement("button");
        btnRevisar.className = "btn";
        btnRevisar.innerHTML = '<i class="fas fa-check"></i> Marcar revisado';
        btnRevisar.style.background = "#4CAF50";
        btnRevisar.style.color = "white";
        btnRevisar.style.margin = "5px";
        btnRevisar.onclick = () => handleMarcarRevisado(contacto.id);
        actions.appendChild(btnRevisar);
      }

      if (contacto.estado !== "DESHABILITADA") {
        const btnDeshabilitar = document.createElement("button");
        btnDeshabilitar.className = "btn";
        btnDeshabilitar.innerHTML = '<i class="fas fa-times"></i> Deshabilitar';
        btnDeshabilitar.style.background = "#f44336";
        btnDeshabilitar.style.color = "white";
        btnDeshabilitar.style.margin = "5px";
        btnDeshabilitar.onclick = () => handleDeshabilitar(contacto.id);
        actions.appendChild(btnDeshabilitar);
      }
    }
  };

  return (
    <div>
      {/* Encabezado */}
      <div className="topline">
        <div>
          <h1>Panel de Administración — Contactos</h1>
          <div className="note">
            Gestiona los contactos recibidos. Marca como revisados o deshabilita según sea necesario.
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
        {["TODOS", "PENDIENTE", "REVISADA", "DESHABILITADA"].map((status) => (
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
            placeholder="Buscar en contactos..."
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
          <i className="fas fa-spinner fa-spin"></i> Cargando contactos...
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
                  <th style={{ padding: "12px", textAlign: "left", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Mensaje</th>
                  <th style={{ padding: "12px", textAlign: "center", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Estado</th>
                  <th style={{ padding: "12px", textAlign: "center", whiteSpace: "nowrap", fontSize: "0.9rem" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedContactos.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center", padding: "30px", color: "#666" }}>
                      {searchTerm.trim() || statusFilter !== "TODOS" ? 
                        "No se encontraron contactos" : 
                        "No hay contactos para mostrar"}
                    </td>
                  </tr>
                ) : (
                  paginatedContactos.map((contacto, idx) => (
                    <tr
                      key={contacto.id}
                      onClick={() => handleSelectContacto(contacto)}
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
                      }}>{contacto.nombreCompleto}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "150px",
                        fontSize: "0.9rem"
                      }}>{contacto.email}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "120px",
                        fontSize: "0.9rem"
                      }}>{contacto.telefono}</td>
                      <td style={{ 
                        padding: "12px", 
                        maxWidth: "200px",
                        fontSize: "0.85rem",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      }} title={contacto.mensaje}>
                        {contacto.mensaje?.substring(0, 50) || "-"}
                        {contacto.mensaje?.length > 50 ? "..." : ""}
                      </td>
                      <td style={{ padding: "12px", textAlign: "center" }}>
                        <span style={{
                          background: getEstadoColor(contacto.estado).background,
                          color: getEstadoColor(contacto.estado).color,
                          padding: "4px 8px",
                          fontSize: "0.75rem",
                          fontWeight: "bold",
                          display: "inline-block",
                          whiteSpace: "nowrap"
                        }}>
                          {contacto.estado || "PENDIENTE"}
                        </span>
                      </td>
                      <td style={{ padding: "12px", textAlign: "center" }}>
                        <div style={{ 
                          display: "flex", 
                          gap: "5px", 
                          justifyContent: "center", 
                          flexWrap: "nowrap" 
                        }}>
                          {contacto.estado !== "REVISADA" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMarcarRevisado(contacto.id);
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
                              <i className="fas fa-check" style={{ fontSize: "0.8rem" }}></i> Revisar
                            </button>
                          )}
                          {contacto.estado !== "DESHABILITADA" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeshabilitar(contacto.id);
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
                              <i className="fas fa-times" style={{ fontSize: "0.8rem" }}></i> Deshab.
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
              Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredContactos.length)} de {filteredContactos.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}