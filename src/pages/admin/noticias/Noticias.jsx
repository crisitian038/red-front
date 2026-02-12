import { useEffect, useState } from "react";
import {
  getNoticias,
  crearNoticia,
  actualizarNoticia,
  eliminarNoticia
} from "../../../api/noticias.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function Noticias() {
  // --- ESTADOS ---
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedNoticia, setSelectedNoticia] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    titulo: "",
    descripcionCorta: "",
    introduccion: "",
    contenido: "",
    imagen: "",
    publicada: true
  });

  const [search, setSearch] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("todas");
  const [ordenFecha, setOrdenFecha] = useState("desc");

  useEffect(() => {
    cargarNoticias();
  }, []);

  const cargarNoticias = async () => {
    try {
      setLoading(true);
      const data = await getNoticias();
      setNoticias(Array.isArray(data) ? data : (data?.content || []));
    } catch {
      setError("Error al cargar noticias");
    } finally {
      setLoading(false);
    }
  };

  const noticiasFiltradas = noticias
    .filter((n) => {
      const texto = search.toLowerCase();
      const coincideTexto =
        n.titulo?.toLowerCase().includes(texto) ||
        n.descripcionCorta?.toLowerCase().includes(texto) ||
        n.introduccion?.toLowerCase().includes(texto) ||
        n.contenido?.toLowerCase().includes(texto);

      const coincideEstado =
        estadoFiltro === "todas" ||
        (estadoFiltro === "publicadas" && n.publicada) ||
        (estadoFiltro === "borrador" && !n.publicada);

      return coincideTexto && coincideEstado;
    })
    .sort((a, b) => {
      if (!a.fecha || !b.fecha) return 0;
      return ordenFecha === "desc"
        ? new Date(b.fecha) - new Date(a.fecha)
        : new Date(a.fecha) - new Date(b.fecha);
    });

  // --- PAGINACIÓN ---
  const totalPages = Math.ceil(noticiasFiltradas.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const noticiasPaginadas = noticiasFiltradas.slice(startIndex, endIndex);

  // --- MANEJADORES DE EVENTOS ---
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.titulo.trim()) {
      setError("El título es obligatorio");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await actualizarNoticia(editingId, formData);
        setSuccess("Noticia actualizada correctamente");
      } else {
        await crearNoticia(formData);
        setSuccess("Noticia creada correctamente");
      }

      resetForm();
      await cargarNoticias();
      setCurrentPage(1); // Volver a la primera página después de guardar
    } catch {
      setError("Error al guardar noticia");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: "",
      descripcionCorta: "",
      introduccion: "",
      contenido: "",
      imagen: "",
      publicada: true
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (noticia) => {
    setFormData({
      titulo: noticia.titulo,
      descripcionCorta: noticia.descripcionCorta || "",
      introduccion: noticia.introduccion || "",
      contenido: noticia.contenido || "",
      imagen: noticia.imagen || "",
      publicada: noticia.publicada
    });
    setEditingId(noticia.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta noticia?")) return;
    try {
      setLoading(true);
      await eliminarNoticia(id);
      setSuccess("Noticia eliminada correctamente");
      await cargarNoticias();
      setCurrentPage(1); // Volver a la primera página después de eliminar
    } catch {
      setError("Error al eliminar noticia");
    } finally {
      setLoading(false);
    }
  };

  // --- LÓGICA DEL SIDEBAR (IMPERATIVA) ---
  const handleSelectNoticia = (noticia) => {
    setSelectedNoticia(noticia);
    updateSidebar(noticia);
  };

  const updateSidebar = (noticia) => {
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    const title = sidebar.querySelector(".sidebar-title");
    const subtitle = sidebar.querySelector(".sidebar-subtitle");
    const content = sidebar.querySelector(".glossary-content");
    const actions = document.getElementById("sidebar-actions");

    if (title) title.textContent = "Detalles de noticia";
    if (subtitle) subtitle.textContent = noticia.titulo || "Sin título";

    if (content) {
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Introducción:</strong>
          <div class="content">${noticia.introduccion || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Descripción:</strong>
          <div class="content">${noticia.descripcionCorta || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Estado:</strong>
          <div class="content">
            <span style="background: ${noticia.publicada ? "#c8e6c9" : "#ffcccc"}; padding: 2px 6px; border-radius: 4px;">
              ${noticia.publicada ? "PUBLICADA" : "BORRADOR"}
            </span>
          </div>
        </div>
      `;
    }

    if (actions) actions.innerHTML = ""; // Limpiar acciones ya que en noticias son distintas
  };

  // --- EXPORTACIÓN ---
  const exportarExcel = () => {
    const data = noticias.map(n => ({
      Título: n.titulo,
      Descripción: n.descripcionCorta,
      Fecha: n.fecha,
      Publicada: n.publicada ? "Sí" : "No"
    }));
    exportToExcel(data, "noticias", "Noticias");
  };

  const exportarPDF = () => {
    const data = noticias.map(n => ({
      Título: n.titulo,
      Descripción: n.descripcionCorta,
      Fecha: n.fecha,
      Publicada: n.publicada ? "Sí" : "No"
    }));
    exportToPDF(data, "noticias", "Reporte de Noticias");
  };

  return (
    <div>
      <div className="topline">
        <div>
          <h1>Panel de Administracion — Noticias</h1>
          <div className="note">
            Gestiona las noticias registradas en el sistema
          </div>
        </div>
        {/* BOTONES ACCIÓN - ACTUALIZADOS */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="btn"
            onClick={() => setShowForm(!showForm)}
            style={{
              background: "var(--azul-oscuro)",
              color: "white",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <i className="fas fa-plus"></i> {editingId ? "Editando..." : "Nueva Noticia"}
          </button>
          <button className="btn btn-revisar" onClick={cargarNoticias}>
            <i className="fas fa-sync-alt"></i> Actualizar
          </button>
          <button className="btn btn-revisar" onClick={exportarExcel}>
            <i className="fas fa-file-excel"></i> Excel
          </button>
          <button className="btn btn-revisar" onClick={exportarPDF}>
            <i className="fas fa-file-pdf"></i> PDF
          </button>

        </div>
      </div>

      {/* ALERTAS */}
      {error && <div style={{ background: "#ffebee", border: "1px solid #f44336", color: "#c62828", padding: "10px", borderRadius: "8px", marginBottom: "15px" }}>{error}</div>}
      {success && <div style={{ background: "#e8f5e9", border: "1px solid #4CAF50", color: "#2e7d32", padding: "10px", borderRadius: "8px", marginBottom: "15px" }}>{success}</div>}

      {/* FORMULARIO */}
     {showForm && (
  <div style={{ background: "white", padding: "20px", borderRadius: "8px", border: "2px solid var(--azul-oscuro)", marginBottom: "20px" }}>
    <form onSubmit={handleSubmit}>

      <label style={{ fontWeight: "600" }}>Título *</label>
      <input
        name="titulo"
        value={formData.titulo}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "12px" }}
      />

      <label style={{ fontWeight: "600" }}>Descripción corta</label>
      <textarea
        name="descripcionCorta"
        value={formData.descripcionCorta}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "12px" }}
      />

      <label style={{ fontWeight: "600" }}>Introducción</label>
      <textarea
        name="introduccion"
        value={formData.introduccion}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "12px" }}
      />

      <label style={{ fontWeight: "600" }}>Contenido completo</label>
      <textarea
        name="contenido"
        value={formData.contenido}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "12px" }}
      />

      <label style={{ fontWeight: "600" }}>URL de imagen</label>
      <input
        name="imagen"
        value={formData.imagen}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginBottom: "12px" }}
      />

      {/* PUBLICADA alineado */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
        <input
          type="checkbox"
          name="publicada"
          checked={formData.publicada}
          onChange={handleChange}
          style={{ width: "18px", height: "18px" }}
        />
        <span style={{ fontWeight: "600" }}>Publicada</span>
      </div>

      <button type="submit" style={{ background: "var(--azul-oscuro)", color: "white", padding: "10px 20px", border: "none", borderRadius: "6px" }}>
        {loading ? "Guardando..." : "Guardar"}
      </button>
      <button type="button" onClick={resetForm} style={{ marginLeft: "10px", padding: "10px 20px" }}>
        Cancelar
      </button>

    </form>
  </div>
)}


      {/* FILTROS */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Buscar noticia..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // Resetear a primera página al buscar
          }}
          style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "16px", height: "48px", minWidth: "150px" }}
        />
        <select
          value={estadoFiltro}
          onChange={(e) => {
            setEstadoFiltro(e.target.value);
            setCurrentPage(1); // Resetear a primera página al cambiar filtro
          }}
          style={{ padding: "14px 16px", height: "48px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "16px", minWidth: "150px" }}
        >
          <option value="todas">Todas</option>
          <option value="publicadas">Publicadas</option>
          <option value="borrador">Borradores</option>
        </select>
        <select
          value={ordenFecha}
          onChange={(e) => setOrdenFecha(e.target.value)}
          style={{ padding: "14px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px", height: "48px", minWidth: "180px" }}
        >
          <option value="desc">Más recientes</option>
          <option value="asc">Más antiguas</option>
        </select>
      </div>

      {/* TABLA */}
      <div style={{ background: "white", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", overflow: "hidden", marginBottom: "20px" }}>
        <table width="100%" style={{ borderCollapse: "collapse" }}>
          <thead style={{ background: "var(--azul-oscuro)", color: "white" }}>
            <tr>
              <th style={{ padding: "15px" }}>Título</th>
              <th style={{ padding: "15px" }}>Fecha</th>
              <th style={{ padding: "15px" }}>Estado</th>
              <th style={{ padding: "15px" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {noticiasPaginadas.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: "30px", textAlign: "center", color: "#666" }}>
                  {search.trim() || estadoFiltro !== "todas" ?
                    "No se encontraron noticias" :
                    "No hay noticias para mostrar"}
                </td>
              </tr>
            ) : (
              noticiasPaginadas.map((n, i) => (
                <tr
                  key={n.id}
                  onClick={() => handleSelectNoticia(n)}
                  style={{
                    background: i % 2 === 0 ? "#f9f9f9" : "white",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee"
                  }}
                >
                  <td style={{ padding: "15px" }}><strong>{n.titulo}</strong></td>
                  <td style={{ padding: "15px", textAlign: "center" }}>{n.fecha || "-"}</td>
                  <td style={{ padding: "15px", textAlign: "center" }}>
                    <span style={{ background: n.publicada ? "#c8e6c9" : "#ffcccc", color: n.publicada ? "#2e7d32" : "#c62828", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem", fontWeight: "bold" }}>
                      {n.publicada ? "PUBLICADA" : "BORRADOR"}
                    </span>
                  </td>
                  <td className="actions">
                    <button className="btn btn-editar" onClick={(e) => { e.stopPropagation(); handleEdit(n); }} ><i className="fas fa-edit"></i> Editar</button>
                    <button className="btn btn-eliminar" onClick={(e) => { e.stopPropagation(); handleDelete(n.id); }} ><i className="fas fa-trash"></i> Eliminar</button>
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
          Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, noticiasFiltradas.length)} de {noticiasFiltradas.length}
        </span>
      </div>
    </div>
  );
}