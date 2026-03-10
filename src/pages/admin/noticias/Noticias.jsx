
import { useEffect, useState } from "react";
import {
  getNoticias,
  crearNoticia,
  actualizarNoticia,
  eliminarNoticia
} from "../../../api/noticias.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

import ConfirmModal from "../../../components/ConfirmModal";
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
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [formData, setFormData] = useState({
    titulo: "",
    descripcionCorta: "",
    introduccion: "",
    contenido: "",
    imagenUrl: "",
    imagenFile: null,
    imagenPreview: "",
    publicada: true
  });

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [confirmType, setConfirmType] = useState("danger");


  const [search, setSearch] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("todas");
  const [ordenFecha, setOrdenFecha] = useState("desc");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getEstadoNoticiaColor = (publicada) => {
    return publicada
      ? { background: "#e6f7e6", color: "#2e7d32", border: "#4CAF50" }
      : { background: "#ffe9e9", color: "#c62828", border: "#f44336" };
  };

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
    const { name, value, type, checked, files } = e.target;
    
    if (name === "imagenFile" && files && files.length > 0) {
      const file = files[0];
      
      console.log("📁 Archivo seleccionado:", {
        nombre: file.name,
        tipo: file.type,
        tamaño: file.size,
        esImagen: file.type.startsWith("image/")
      });
      
      // Validar tipo de archivo
      if (!file.type.startsWith("image/")) {
        setError("Por favor selecciona una imagen válida");
        return;
      }
      
      // Crear preview
      const reader = new FileReader();
      reader.onload = (event) => {
        console.log("✅ Preview generado");
        setFormData(prev => ({
          ...prev,
          imagenFile: file,
          imagenPreview: event.target.result
        }));
      };
      reader.readAsDataURL(file);
      setError("");
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value
      }));
    }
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

    // ✅ Enviar directamente el objeto formData completo
    if (editingId) {
      await actualizarNoticia(editingId, formData);
      setSuccess("Noticia actualizada correctamente");
    } else {
      await crearNoticia(formData);
      setSuccess("Noticia creada correctamente");
    }

    resetForm();
    await cargarNoticias();
    setCurrentPage(1);

  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Error al guardar noticia");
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
      imagenUrl: "",
      imagenFile: null,
      imagenPreview: "",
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
      imagenUrl: (noticia.imagen && noticia.imagen.startsWith("http")) ? noticia.imagen : "",
      imagenFile: null,
      imagenPreview: noticia.imagen
  ? `http://localhost:8081${noticia.imagen}`
  : "",
      publicada: noticia.publicada
    });
    setEditingId(noticia.id);
    setShowForm(true);
  };


  const openConfirmModal = (title, message, onConfirm, type = "danger")=>{
    setConfirmTitle(title); 
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  }


  const handleDelete = async (id) => {
    openConfirmModal(
      "Eliminar noticia",
      "¿Estás seguro de que quieres eliminar esta noticia?",
      async () => {
        if (!window.confirm("¿Eliminar esta noticia?")) return;
        try {
          setLoading(true);
          await eliminarNoticia(id);
          setSuccess("Noticia eliminada correctamente");
          await cargarNoticias();
      setCurrentPage(1);
    } catch {
      setError("Error al eliminar noticia");
    } finally {
      setLoading(false);
    }
    });
  };

  // --- LÓGICA DEL SIDEBAR ---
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
      const estadoColor = getEstadoNoticiaColor(noticia.publicada);
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Introducción:</strong>
          <div class="content">${noticia.introduccion || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Descripción:</strong>
          <div class="content">${noticia.descripcionCorta || "-"}</div>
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
            display: inline-block;
          ">
            ${noticia.publicada ? "PUBLICADA" : "BORRADOR"}
          </span>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
    }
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
            Panel de Administración — Noticias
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
            Gestiona las noticias registradas en el sistema
          </div>
        </div>

        {/* BOTONES ACCIÓN */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              background: showForm ? "#f44336" : "#5A0C28",
              border: "none",
              borderRadius: "40px",
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              color: "white",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 4px 12px rgba(90,12,40,0.2)"
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = showForm ? "#d32f2f" : "#8c1d40"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = showForm ? "#f44336" : "#5A0C28"; }}
          >
            <i className={`fas fa-${showForm ? "times" : "plus"}`}></i>
            {showForm ? "Cerrar" : (editingId ? "Editando..." : "Nueva Noticia")}
          </button>

          <button
            onClick={cargarNoticias}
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
            onClick={exportarExcel}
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
            onClick={exportarPDF}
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

      {/* FILTROS */}
      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "25px"
      }}>
        {["todas", "publicadas", "borrador"].map((estado) => (
          <button
            key={estado}
            onClick={() => {
              setEstadoFiltro(estado);
              setCurrentPage(1);
            }}
            style={{
              background: estadoFiltro === estado ? "#D4AF37" : "white",
              color: estadoFiltro === estado ? "#5A0C28" : "#5A0C28",
              border: estadoFiltro === estado ? "none" : "1px solid #e0e0e0",
              padding: "8px 20px",
              borderRadius: "40px",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: estadoFiltro === estado ? "0 4px 12px rgba(212,175,55,0.3)" : "none"
            }}
            onMouseEnter={(e) => {
              if (estadoFiltro !== estado) {
                e.currentTarget.style.background = "#f5f5f5";
                e.currentTarget.style.borderColor = "#D4AF37";
              }
            }}
            onMouseLeave={(e) => {
              if (estadoFiltro !== estado) {
                e.currentTarget.style.background = "white";
                e.currentTarget.style.borderColor = "#e0e0e0";
              }
            }}
          >
            {estado === "todas" ? "Todas" : estado === "publicadas" ? "Publicadas" : "Borradores"}
          </button>
        ))}

        <select
          value={ordenFecha}
          onChange={(e) => setOrdenFecha(e.target.value)}
          style={{
            padding: "8px 30px 8px 16px",
            border: "1px solid #e0e0e0",
            borderRadius: "40px",
            background: "white",
            fontSize: "0.9rem",
            color: "#5A0C28",
            fontWeight: 500,
            outline: "none",
            cursor: "pointer",
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%235A0C28'><path d='M7 10l5 5 5-5z'/></svg>")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 12px center",
            backgroundSize: "16px"
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <option value="desc">Más recientes</option>
          <option value="asc">Más antiguas</option>
        </select>
      </div>

      {/* BÚSQUEDA */}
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
            placeholder="Buscar noticia..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              flex: 1,
              padding: "12px 0",
              border: "none",
              outline: "none",
              fontSize: "0.95rem",
              background: "transparent"
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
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
      </div>

      {/* FORMULARIO */}
      {showForm && (
        <div style={{
          background: "white",
          borderRadius: "32px",
          padding: isMobile ? "30px 25px" : "40px 35px",
          marginBottom: "30px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
          border: "1px solid rgba(212,175,55,0.2)"
        }}>
          <h3 style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "#5A0C28",
            marginBottom: "25px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <i className={`fas fa-${editingId ? "edit" : "plus"}`} style={{ color: "#D4AF37" }}></i>
            {editingId ? "Editar Noticia" : "Nueva Noticia"}
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Título */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Título *
              </label>
              <input
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            {/* Descripción corta */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Descripción corta
              </label>
              <textarea
                name="descripcionCorta"
                value={formData.descripcionCorta}
                onChange={handleChange}
                rows="3"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  resize: "vertical"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            {/* Introducción */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Introducción
              </label>
              <textarea
                name="introduccion"
                value={formData.introduccion}
                onChange={handleChange}
                rows="4"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  resize: "vertical"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            {/* Contenido completo */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Contenido completo
              </label>
              <textarea
                name="contenido"
                value={formData.contenido}
                onChange={handleChange}
                rows="6"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  transition: "border 0.2s, box-shadow 0.2s",
                  resize: "vertical"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            {/* Imagen - Opción 1: URL o Opción 2: Archivo */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "12px", fontWeight: 600, color: "#5A0C28" }}>
                <i className="fas fa-image" style={{ marginRight: "8px", color: "#D4AF37" }}></i>
                Imagen de portada
              </label>

              {/* Tabs para elegir entre URL o Archivo */}
              <div style={{ display: "flex", gap: "10px", marginBottom: "15px", borderBottom: "2px solid #e0e0e0" }}>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, imagenFile: null })}
                  style={{
                    padding: "12px 20px",
                    border: "none",
                    background: formData.imagenFile ? "transparent" : "#D4AF37",
                    color: formData.imagenFile ? "#999" : "#5A0C28",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    borderBottom: formData.imagenFile ? "none" : "3px solid #D4AF37",
                    fontSize: "0.95rem"
                  }}
                >
                  <i className="fas fa-link" style={{ marginRight: "8px" }}></i>
                  URL Externa
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, imagenUrl: "" })}
                  style={{
                    padding: "12px 20px",
                    border: "none",
                    background: formData.imagenFile ? "#D4AF37" : "transparent",
                    color: formData.imagenFile ? "#5A0C28" : "#999",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    borderBottom: formData.imagenFile ? "3px solid #D4AF37" : "none",
                    fontSize: "0.95rem"
                  }}
                >
                  <i className="fas fa-upload" style={{ marginRight: "8px" }}></i>
                  Subir archivo
                </button>
              </div>

              {/* Opción 1: Pegad URL */}
              {!formData.imagenFile && (
                <input
                  type="text"
                  name="imagenUrl"
                  placeholder="https://ejemplo.com/imagen.jpg"
                  value={formData.imagenUrl}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    fontSize: "1rem",
                    border: "1px solid #e0e0e0",
                    borderRadius: "16px",
                    outline: "none",
                    transition: "border 0.2s, box-shadow 0.2s"
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
                />
              )}

              {/* Opción 2: Subir archivo */}
              {formData.imagenFile === null || formData.imagenFile instanceof File ? (
                <div style={{
                  border: "2px dashed #D4AF37",
                  borderRadius: "16px",
                  padding: "20px",
                  textAlign: "center",
                  background: "rgba(212,175,55,0.05)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: formData.imagenFile ? "none" : "block"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C99B2E"; e.currentTarget.style.background = "rgba(212,175,55,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.background = "rgba(212,175,55,0.05)"; }}>
                  <input
                    type="file"
                    name="imagenFile"
                    onChange={handleChange}
                    accept="image/*"
                    style={{
                      display: "none"
                    }}
                    id="imagenFileInput"
                  />
                  <label htmlFor="imagenFileInput" style={{ cursor: "pointer", display: "block" }}>
                    <i className="fas fa-cloud-upload-alt" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "10px", display: "block" }}></i>
                    <p style={{ margin: "0 0 8px", fontWeight: 600, color: "#5A0C28" }}>
                      Haz clic o arrastra una imagen
                    </p>
                    <p style={{ margin: "0", fontSize: "0.9rem", color: "#999" }}>
                      Formatos soportados: JPG, PNG, GIF, WebP
                    </p>
                  </label>
                </div>
              ) : null
              }

              {/* Vista previa de la imagen */}
              {formData.imagenPreview && (
                <div style={{
                  marginTop: "20px",
                  textAlign: "center",
                  padding: "15px",
                  background: "rgba(212,175,55,0.05)",
                  borderRadius: "16px",
                  border: "1px solid rgba(212,175,55,0.2)"
                }}>
                  <p style={{ margin: "0 0 12px", fontSize: "0.9rem", fontWeight: 600, color: "#5A0C28" }}>
                    <i className="fas fa-eye" style={{ marginRight: "8px", color: "#D4AF37" }}></i>
                    Preview
                  </p>
                  <img
                    src={formData.imagenPreview}
                    alt="Preview"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "300px",
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                    }}
                  />
                  {formData.imagenFile && (
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, imagenFile: null, imagenPreview: "" })}
                      style={{
                        marginTop: "12px",
                        padding: "8px 16px",
                        background: "#f44336",
                        border: "none",
                        color: "white",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        transition: "all 0.2s"
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#d32f2f"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "#f44336"; }}
                    >
                      <i className="fas fa-trash" style={{ marginRight: "6px" }}></i>
                      Eliminar
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Publicada */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "30px" }}>
              <input
                type="checkbox"
                name="publicada"
                checked={formData.publicada}
                onChange={handleChange}
                style={{
                  width: "20px",
                  height: "20px",
                  accentColor: "#D4AF37",
                  cursor: "pointer"
                }}
              />
              <span style={{ fontWeight: 600, color: "#5A0C28" }}>Publicada</span>
            </div>

            {/* Botones */}
            <div style={{ display: "flex", gap: "15px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={resetForm}
                style={{
                  background: "transparent",
                  border: "2px solid #5A0C28",
                  color: "#5A0C28",
                  padding: "14px 28px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#5A0C28"; e.currentTarget.style.color = "white"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#5A0C28"; }}
              >
                <i className="fas fa-times"></i> Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: loading ? "#ccc" : "#D4AF37",
                  border: "none",
                  color: "#5A0C28",
                  padding: "14px 32px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: loading ? "default" : "pointer",
                  transition: "all 0.2s",
                  boxShadow: loading ? "none" : "0 8px 16px rgba(212,175,55,0.25)"
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#C99B2E";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.background = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
                  }
                }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    {editingId ? "Guardando..." : "Creando..."}
                  </>
                ) : (
                  <>
                    <i className="fas fa-save"></i>
                    {editingId ? "Actualizar" : "Guardar"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TABLA */}
      {loading && !showForm ? ( // mostramos spinner solo si no está el formulario
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.03)"
        }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
          <span style={{ color: "#5A0C28", fontSize: "1.1rem" }}>Cargando noticias...</span>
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
              minWidth: "700px"
            }}>
              <thead>
                <tr style={{ background: "#5A0C28", color: "white" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Título</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Fecha</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Estado</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {noticiasPaginadas.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                      {search.trim() || estadoFiltro !== "todas" ? "No se encontraron noticias" : "No hay noticias para mostrar"}
                    </td>
                  </tr>
                ) : (
                  noticiasPaginadas.map((n, idx) => {
                    const estadoColor = getEstadoNoticiaColor(n.publicada);
                    return (
                      <tr
                        key={n.id}
                        onClick={() => handleSelectNoticia(n)}
                        style={{
                          background: idx % 2 === 0 ? "#fafafc" : "white",
                          cursor: "pointer",
                          borderBottom: "1px solid rgba(212,175,55,0.1)",
                          transition: "background 0.2s"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                        onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? "#fafafc" : "white"}
                      >
                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151", fontWeight: 600 }}>{n.titulo}</td>
                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{n.fecha || "-"}</td>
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
                            display: "inline-block"
                          }}>
                            {n.publicada ? "PUBLICADA" : "BORRADOR"}
                          </span>
                        </td>
                        <td style={{ padding: "16px", textAlign: "center" }}>
                          <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(n);
                              }}
                              style={{
                                background: "#5A0C28",
                                color: "white",
                                border: "none",
                                padding: "8px 14px",
                                borderRadius: "40px",
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                transition: "all 0.2s"
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "#8c1d40"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "#5A0C28"; e.currentTarget.style.transform = "translateY(0)"; }}
                            >
                              <i className="fas fa-edit"></i> Editar
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(n.id);
                              }}
                              style={{
                                background: "#f44336",
                                color: "white",
                                border: "none",
                                padding: "8px 14px",
                                borderRadius: "40px",
                                fontSize: "0.8rem",
                                fontWeight: 600,
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                transition: "all 0.2s"
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "#d32f2f"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "#f44336"; e.currentTarget.style.transform = "translateY(0)"; }}
                            >
                              <i className="fas fa-trash"></i> Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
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
              Mostrando {noticiasFiltradas.length > 0 ? startIndex + 1 : 0}-{endIndex} de {noticiasFiltradas.length}
            </span>
          </div>
        </>
      )}

      <ConfirmModal 
      isOpen={confirmModalOpen}
      onClose={()=> setConfirmModalOpen(false)}
      onConfirm={confirmAction}
      title={confirmTitle}
      message={confirmMessage}
      confirmText="Si, Continuar"
      cancelText="cancelar"
      type={confirmType}

      />
    </div>
  );
}