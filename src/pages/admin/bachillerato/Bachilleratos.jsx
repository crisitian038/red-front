import { useEffect, useState } from "react";
import {
  getBachilleratos,
  marcarInscrito,
  cancelarBachillerato,
} from "../../../api/bachi.service.js";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function bachillerato() {
  const [bachilleratos, setBachilleratos] = useState([]);
  const [filteredBachilleratos, setFilteredBachilleratos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBachillerato, setSelectedBachillerato] = useState(null);

  // Cargar bachilleratos
  const cargar = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      console.log("🔑 Token en localStorage:", token ? "✅ Presente" : "❌ NO PRESENTE");
      
      const data = await getBachilleratos();
      console.log("📊 Respuesta de bachilleratos:", data);
      
      // Extraer el array correcto
      let bachilleratos = [];
      if (Array.isArray(data)) {
        bachilleratos = data;
      } else if (data?.content && Array.isArray(data.content)) {
        bachilleratos = data.content;
      }
      
      setBachilleratos(bachilleratos);
    } catch (e) {
      console.error("❌ Error cargando bachilleratos:", {
        status: e.response?.status,
        statusText: e.response?.statusText,
        data: e.response?.data,
      });
      setBachilleratos([]);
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

    setFilteredBachilleratos(filtered);
    setCurrentPage(1);
  }, [bachilleratos, statusFilter, searchTerm]);

  // Paginación
  const totalPages = Math.ceil(filteredBachilleratos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedBachilleratos = filteredBachilleratos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleMarcarInscrito = async (id) => {
    try {
      await marcarInscrito(id);
      cargar();
    } catch (e) {
      console.error("Error al marcar inscrito:", e);
    }
  };

  const handleCancelar = async (id) => {
    if (confirm("¿Estás seguro de que deseas cancelar este bachillerato?")) {
      try {
        await cancelarBachillerato(id);
        cargar();
      } catch (e) {
        console.error("Error al cancelar:", e);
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
            <span class="status-${bachillerato.estado?.toLowerCase() || "en_proceso"}">
              ${bachillerato.estado || "EN_PROCESO"}
            </span>
          </div>
        </div>
        <div class="glossary-entry">
          <strong>Mensaje:</strong>
          <div class="content">${bachillerato.mensaje || "-"}</div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      if (bachillerato.estado !== "INSCRITO") {
        const btnRevisar = document.createElement("button");
        btnRevisar.className = "btn btn-revisar";
        btnRevisar.textContent = "Marcar inscrito";
        btnRevisar.onClick = () => handleMarcarInscrito(bachillerato.id);
        actions.appendChild(btnRevisar);
      }

      if (bachillerato.estado !== "CANCELADO") {
        const btnCancelar = document.createElement("button");
        btnCancelar.className = "btn btn-cancelar";
        btnCancelar.textContent = "Cancelar";
        btnCancelar.onClick = () => handleCancelar(bachillerato.id);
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
          <i className="fas fa-spinner fa-spin"></i> Cargando bachilleratos...
        </div>
      ) : paginatedBachilleratos.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
          No hay bachilleratos para mostrar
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
                  <th>Curp</th>
                  <th>FechaNacimiento</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBachilleratos.map((bachillerato) => (
                  <tr
                    key={bachillerato.id}
                    onClick={() => handleSelectBachillerato(bachillerato)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{bachillerato.nombreCompleto}</td>
                    <td>{bachillerato.email}</td>
                    <td>{bachillerato.telefono}</td>
                    <td>{bachillerato.curp}</td>
                    <td>{bachillerato.fechaNacimiento}</td>
                    <td>
                      <span className={`status-${bachillerato.estado?.toLowerCase() || "en_proceso"}`}>
                        {bachillerato.estado || "EN_PROCESO"}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        {bachillerato.estado !== "INSCRITO" && (
                          <button
                            className="btn btn-revisar"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarcarInscrito(bachillerato.id);
                            }}
                          >
                            Marcar inscrito
                          </button>
                        )}
                        {bachillerato.estado !== "CANCELADO" && (
                          <button
                            className="btn btn-cancelar"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCancelar(bachillerato.id);
                            }}
                          >
                            Cancelar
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
              Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredBachilleratos.length)} de {filteredBachilleratos.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
