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

  // Cargar contactos
  const cargar = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      console.log("🔑 Token en localStorage:", token ? "✅ Presente" : "❌ NO PRESENTE");
      
      const data = await getContactos();
      console.log("📊 Respuesta de contactos:", data);
      
      // Extraer el array correcto
      let contactos = [];
      if (Array.isArray(data)) {
        contactos = data;
      } else if (data?.content && Array.isArray(data.content)) {
        contactos = data.content;
      }
      
      setContactos(contactos);
    } catch (e) {
      console.error("❌ Error cargando contactos:", {
        status: e.response?.status,
        statusText: e.response?.statusText,
        data: e.response?.data,
      });
      setContactos([]);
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

    // Filtro por estado
    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((c) => c.estado === statusFilter);
    }

    // Filtro por búsqueda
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
    setCurrentPage(1);
  }, [contactos, statusFilter, searchTerm]);

  // Paginación
  const totalPages = Math.ceil(filteredContactos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedContactos = filteredContactos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleMarcarRevisado = async (id) => {
    try {
      await marcarRevisado(id);
      cargar();
    } catch (e) {
      console.error("Error al marcar revisado:", e);
    }
  };

  const handleDeshabilitar = async (id) => {
    if (confirm("¿Estás seguro de que deseas deshabilitar este contacto?")) {
      try {
        await deshabilitarContacto(id);
        cargar();
      } catch (e) {
        console.error("Error al deshabilitar:", e);
      }
    }
  };

  const handleExportarExcel = () => {
    const dataToExport = filteredContactos.map((c) => ({
      Nombre: c.nombreCompleto,
      Email: c.email,
      Teléfono: c.telefono,
      Estado: c.estado,
      Mensaje: c.mensaje?.substring(0, 50),
      Fecha: c.fechaCreacion,
    }));
    exportToExcel(dataToExport, `Contactos_${new Date().toISOString().split('T')[0]}`);
  };

  const handleExportarPDF = () => {
    const dataToExport = filteredContactos.map((c) => ({
      Nombre: c.nombreCompleto,
      Email: c.email,
      Teléfono: c.telefono,
      Estado: c.estado,
      Mensaje: c.mensaje?.substring(0, 50),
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

    if (title) title.textContent = "Detalles de Contacto";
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
            <span class="status-${contacto.estado?.toLowerCase() || "pendiente"}">
              ${contacto.estado || "PENDIENTE"}
            </span>
          </div>
        </div>
        <div class="glossary-entry">
          <strong>Mensaje:</strong>
          <div class="content">${contacto.mensaje || "-"}</div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      if (contacto.estado !== "REVISADA") {
        const btnRevisar = document.createElement("button");
        btnRevisar.className = "btn btn-revisar";
        btnRevisar.textContent = "Marcar Revisada";
        btnRevisar.onClick = () => handleMarcarRevisado(contacto.id);
        actions.appendChild(btnRevisar);
      }

      if (contacto.estado !== "DESHABILITADA") {
        const btnDeshabilitar = document.createElement("button");
        btnDeshabilitar.className = "btn btn-deshabilitar";
        btnDeshabilitar.textContent = "Deshabilitar";
        btnDeshabilitar.onClick = () => handleDeshabilitar(contacto.id);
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
            onChange={(e) => setSearchTerm(e.target.value)}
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
      ) : paginatedContactos.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
          No hay contactos para mostrar
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedContactos.map((contacto) => (
                  <tr
                    key={contacto.id}
                    onClick={() => handleSelectContacto(contacto)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{contacto.nombreCompleto}</td>
                    <td>{contacto.email}</td>
                    <td>{contacto.telefono}</td>
                    <td>
                      <span className={`status-${contacto.estado?.toLowerCase() || "pendiente"}`}>
                        {contacto.estado || "PENDIENTE"}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        {contacto.estado !== "REVISADA" && (
                          <button
                            className="btn btn-revisar"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarcarRevisado(contacto.id);
                            }}
                          >
                            Revisar
                          </button>
                        )}
                        {contacto.estado !== "DESHABILITADA" && (
                          <button
                            className="btn btn-deshabilitar"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeshabilitar(contacto.id);
                            }}
                          >
                            Deshabilitar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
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
  