import { useEffect, useState } from "react";
import {
  getContactos,
  marcarRevisado,
  deshabilitarContacto,
} from "../../../api/contactos.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import "./contacto.css";
import ConfirmModal from "../../../components/ConfirmModal";

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100];

export default function Contactos() {
  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContacto, setSelectedContacto] = useState(null);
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
      case "REVISADA":
        return { background: "#e6f7e6", color: "#2e7d32", border: "#4CAF50" };
      case "DESHABILITADA":
        return { background: "#ffe9e9", color: "#c62828", border: "#f44336" };
      case "PENDIENTE":
        return { background: "#fff8e1", color: "#b76e00", border: "#ffb300" };
      default:
        return { background: "#e3f2fd", color: "#1565c0", border: "#2196f3" };
    }
  };

  const cargar = async () => {
    try {
      setLoading(true);
      const data = await getContactos(0, 10000);
      let filtrados = data;

      if (statusFilter !== "TODOS") {
        filtrados = filtrados.filter((c) => c.estado === statusFilter);
      }

      if (searchTerm.trim() !== "") {
        const term = searchTerm.toLowerCase();
        filtrados = filtrados.filter((c) =>
          c.nombreCompleto?.toLowerCase().includes(term) ||
          c.email?.toLowerCase().includes(term) ||
          c.asunto?.toLowerCase().includes(term) || // 🔍 También busca en asunto
          c.mensaje?.toLowerCase().includes(term)
        );
      }

      const total = filtrados.length;
      const start = currentPage * itemsPerPage;
      const end = start + itemsPerPage;

      setContactos(filtrados.slice(start, end));
      setTotalElements(total);
      setTotalPages(Math.ceil(total / itemsPerPage));
      setError("");
    } catch (e) {
      console.error("❌ Error cargando contactos:", e);
      setContactos([]);
      setError("Error al cargar contactos");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, [currentPage, itemsPerPage, statusFilter, searchTerm]);

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(0);
  };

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

  const openConfirmModal = (title, message, onConfirm, type = 'danger') => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  };

  const handleDeshabilitar = (id) => {
    openConfirmModal(
      "Deshabilitar contacto",
      "¿Estás seguro de que deseas deshabilitar este contacto? Esta acción no se puede deshacer.",
      async () => {
        try {
          await deshabilitarContacto(id);
          setSuccess("Contacto deshabilitado correctamente");
          setTimeout(() => setSuccess(""), 3000);
          cargar();
        } catch (e) {
          console.error("Error al deshabilitar:", e);
          setError("Error al deshabilitar contacto");
          setTimeout(() => setError(""), 3000);
        }
      },
      "danger"
    );
  };

  const exportarTodos = async (formato) => {
    try {
      const data = await getContactos(0, 10000);
      let todos = data;

      if (statusFilter !== "TODOS") {
        todos = todos.filter((c) => c.estado === statusFilter);
      }

      if (searchTerm.trim() !== "") {
        const term = searchTerm.toLowerCase();
        todos = todos.filter((c) =>
          c.nombreCompleto?.toLowerCase().includes(term) ||
          c.email?.toLowerCase().includes(term) ||
          c.asunto?.toLowerCase().includes(term) ||
          c.mensaje?.toLowerCase().includes(term)
        );
      }

      const dataToExport = todos.map((c) => ({
        Nombre: c.nombreCompleto,
        Email: c.email,
        Teléfono: c.telefono,
        Asunto: c.asunto || "-",               // 📌 Exportamos asunto
        Mensaje: c.mensaje?.substring(0, 100),
        Estado: c.estado || "PENDIENTE",
        Fecha: c.fechaCreacion,
      }));

      if (formato === "excel") {
        exportToExcel(dataToExport, `Contactos_${new Date().toISOString().split('T')[0]}`);
      } else {
        exportToPDF(dataToExport, `Contactos_${new Date().toISOString().split('T')[0]}`, "Reporte de Contactos");
      }
    } catch (e) {
      console.error("Error al exportar:", e);
      setError("Error al exportar datos");
      setTimeout(() => setError(""), 3000);
    }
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
      const estadoColor = getEstadoColor(contacto.estado);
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
          <strong>Asunto:</strong>
          <div class="content">${contacto.asunto || "-"}</div>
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
            ${contacto.estado || "PENDIENTE"}
          </span>
        </div>
        <div class="glossary-entry" style="margin-top: 15px;">
          <strong>Mensaje completo:</strong>
          <div class="content" style="white-space: pre-wrap; max-height: 200px; overflow-y: auto; background: #fafafc; padding: 12px; border-radius: 12px; margin-top: 8px;">${contacto.mensaje || "-"}</div>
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
        btnRevisar.style.border = "none";
        btnRevisar.style.padding = "10px 18px";
        btnRevisar.style.borderRadius = "40px";
        btnRevisar.style.fontWeight = "600";
        btnRevisar.style.cursor = "pointer";
        btnRevisar.style.transition = "all 0.2s";
        btnRevisar.onmouseenter = (e) => { e.target.style.background = "#43a047"; e.target.style.transform = "translateY(-2px)"; };
        btnRevisar.onmouseleave = (e) => { e.target.style.background = "#4CAF50"; e.target.style.transform = "translateY(0)"; };
        btnRevisar.onclick = () => handleMarcarRevisado(contacto.id);
        actions.appendChild(btnRevisar);
      }
      if (contacto.estado !== "DESHABILITADA") {
        const btnDeshabilitar = document.createElement("button");
        btnDeshabilitar.className = "btn";
        btnDeshabilitar.innerHTML = '<i class="fas fa-times"></i> Deshabilitar';
        btnDeshabilitar.style.background = "#f44336";
        btnDeshabilitar.style.color = "white";
        btnDeshabilitar.style.border = "none";
        btnDeshabilitar.style.padding = "10px 18px";
        btnDeshabilitar.style.borderRadius = "40px";
        btnDeshabilitar.style.fontWeight = "600";
        btnDeshabilitar.style.cursor = "pointer";
        btnDeshabilitar.style.transition = "all 0.2s";
        btnDeshabilitar.onmouseenter = (e) => { e.target.style.background = "#d32f2f"; e.target.style.transform = "translateY(-2px)"; };
        btnDeshabilitar.onmouseleave = (e) => { e.target.style.background = "#f44336"; e.target.style.transform = "translateY(0)"; };
        btnDeshabilitar.onclick = () => handleDeshabilitar(contacto.id);
        actions.appendChild(btnDeshabilitar);
      }
    }
  };

  return (
    <div style={{ padding: isMobile ? "20px" : "30px", background: "#fafafc", minHeight: "100vh" }}>
      {/* ENCABEZADO (se mantiene igual) */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px", marginBottom: "30px" }}>
        <div>
          <h1 style={{ fontSize: isMobile ? "1.8rem" : "2.2rem", fontWeight: 800, color: "#5A0C28", marginBottom: "5px", position: "relative", paddingBottom: "15px" }}>
            Panel de Administración — Contactos
            <span style={{ position: "absolute", bottom: 0, left: 0, width: "80px", height: "4px", background: "#D4AF37", borderRadius: "4px" }}></span>
          </h1>
          <div style={{ color: "#6b7280", fontSize: "0.95rem" }}>
            Gestiona los contactos recibidos. Marca como revisados o deshabilita según sea necesario.
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button onClick={cargar} style={{ background: "white", border: "1px solid #e0e0e0", borderRadius: "40px", padding: "10px 20px", display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#5A0C28", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; }}
          >
            <i className="fas fa-sync-alt"></i> Actualizar
          </button>
          <button onClick={() => exportarTodos("excel")} style={{ background: "white", border: "1px solid #e0e0e0", borderRadius: "40px", padding: "10px 20px", display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#5A0C28", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; }}
          >
            <i className="fas fa-file-excel" style={{ color: "#2e7d32" }}></i> Excel
          </button>
          <button onClick={() => exportarTodos("pdf")} style={{ background: "white", border: "1px solid #e0e0e0", borderRadius: "40px", padding: "10px 20px", display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, color: "#5A0C28", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; }}
          >
            <i className="fas fa-file-pdf" style={{ color: "#c62828" }}></i> PDF
          </button>
        </div>
      </div>

      {/* ALERTAS (igual) */}
      {error && (
        <div style={{ background: "#ffe9e9", borderLeft: "6px solid #c62828", borderRadius: "16px", padding: "16px 20px", marginBottom: "25px", display: "flex", alignItems: "center", gap: "12px", color: "#8b1e1e", fontWeight: 500 }}>
          <i className="fas fa-exclamation-circle" style={{ fontSize: "1.5rem", color: "#c62828" }}></i>
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div style={{ background: "#e6f7e6", borderLeft: "6px solid #2e7d32", borderRadius: "16px", padding: "16px 20px", marginBottom: "25px", display: "flex", alignItems: "center", gap: "12px", color: "#1e3a1e", fontWeight: 500 }}>
          <i className="fas fa-check-circle" style={{ fontSize: "1.5rem", color: "#2e7d32" }}></i>
          <span>{success}</span>
        </div>
      )}

      {/* FILTROS DE ESTADO (igual) */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "25px" }}>
        {["TODOS", "PENDIENTE", "REVISADA", "DESHABILITADA"].map((status) => (
          <button key={status} onClick={() => { setStatusFilter(status); setCurrentPage(0); }} style={{
            background: statusFilter === status ? "#D4AF37" : "white",
            color: statusFilter === status ? "#5A0C28" : "#5A0C28",
            border: statusFilter === status ? "none" : "1px solid #e0e0e0",
            padding: "8px 20px", borderRadius: "40px", fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", transition: "all 0.2s",
            boxShadow: statusFilter === status ? "0 4px 12px rgba(212,175,55,0.3)" : "none"
          }}
            onMouseEnter={(e) => { if (statusFilter !== status) { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; } }}
            onMouseLeave={(e) => { if (statusFilter !== status) { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; } }}
          >
            {status}
          </button>
        ))}
      </div>

      {/* BÚSQUEDA Y SELECTOR (igual) */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px", marginBottom: "25px" }}>
        <div style={{ background: "white", borderRadius: "50px", padding: "4px 4px 4px 20px", display: "flex", alignItems: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.03)", border: "1px solid rgba(212,175,55,0.2)", flex: "1 1 300px" }}>
          <i className="fas fa-search" style={{ color: "#8c1d40", fontSize: "1rem", marginRight: "10px" }}></i>
          <input type="text" placeholder="Buscar por nombre, email, asunto o mensaje..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(0); }} style={{ flex: 1, padding: "12px 0", border: "none", outline: "none", fontSize: "0.95rem", background: "transparent" }} />
          {searchTerm && (
            <button onClick={() => setSearchTerm("")} style={{ background: "none", border: "none", padding: "8px 12px", color: "#999", cursor: "pointer", fontSize: "1rem" }}><i className="fas fa-times"></i></button>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ color: "#5A0C28", fontWeight: 500, fontSize: "0.95rem" }}>Mostrar:</span>
          <select value={itemsPerPage} onChange={handleItemsPerPageChange} style={{ padding: "8px 30px 8px 12px", border: "1px solid #e0e0e0", borderRadius: "40px", background: "white", fontSize: "0.9rem", color: "#5A0C28", fontWeight: 500, outline: "none", cursor: "pointer", appearance: "none", backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='%235A0C28'><path d='M7 10l5 5 5-5z'/></svg>")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "16px" }}>
            {ITEMS_PER_PAGE_OPTIONS.map(option => (<option key={option} value={option}>{option}</option>))}
          </select>
        </div>
      </div>

      {/* TABLA */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "60px", background: "white", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)" }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: "2rem", color: "#D4AF37", marginBottom: "15px", display: "block" }}></i>
          <span style={{ color: "#5A0C28", fontSize: "1.1rem" }}>Cargando contactos...</span>
        </div>
      ) : (
        <>
          <div style={{ background: "white", borderRadius: "24px", overflow: "auto", boxShadow: "0 15px 35px rgba(0,0,0,0.05)", border: "1px solid rgba(212,175,55,0.1)", marginBottom: "20px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "900px" }}>
              <thead>
                <tr style={{ background: "#5A0C28", color: "white" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem", width: "15%" }}>Nombre</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem", width: "15%" }}>Email</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem", width: "10%" }}>Teléfono</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem", width: "25%" }}>Asunto</th> {/* 🔹 Cambiamos título */}
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem", width: "10%" }}>Estado</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem", width: "25%" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {contactos.length === 0 ? (
                  <tr><td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>No hay contactos para mostrar</td></tr>
                ) : (
                  contactos.map((contacto, idx) => {
                    const estadoColor = getEstadoColor(contacto.estado);
                    return (
                      <tr key={contacto.id} onClick={() => handleSelectContacto(contacto)} style={{ background: idx % 2 === 0 ? "#fafafc" : "white", cursor: "pointer", borderBottom: "1px solid rgba(212,175,55,0.1)", transition: "background 0.2s" }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                        onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? "#fafafc" : "white"}
                      >
                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151", wordBreak: "break-word" }}>{contacto.nombreCompleto}</td>
                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151", wordBreak: "break-word" }}>{contacto.email}</td>
                        <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{contacto.telefono}</td>
                        <td style={{ padding: "16px", fontSize: "0.9rem", color: "#6b7280", maxWidth: "250px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={contacto.asunto}>
                          {contacto.asunto || "-"}{contacto.asunto?.length > 50 ? "..." : ""} {/* 🔹 Mostramos asunto */}
                        </td>
                        <td style={{ padding: "16px", textAlign: "center" }}>
                          <span style={{ background: estadoColor.background, color: estadoColor.color, padding: "6px 16px", borderRadius: "40px", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.5px", border: `1px solid ${estadoColor.border}40`, display: "inline-block", whiteSpace: "nowrap" }}>
                            {contacto.estado || "PENDIENTE"}
                          </span>
                        </td>
                        <td style={{ padding: "16px", textAlign: "center" }}>
                          <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                            {contacto.estado !== "REVISADA" && (
                              <button onClick={(e) => { e.stopPropagation(); handleMarcarRevisado(contacto.id); }} style={{ background: "#4CAF50", color: "white", border: "none", padding: "8px 14px", borderRadius: "40px", fontSize: "0.8rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", transition: "all 0.2s" }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#43a047"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "#4CAF50"; e.currentTarget.style.transform = "translateY(0)"; }}
                              >
                                <i className="fas fa-check" style={{ fontSize: "0.8rem" }}></i> Revisar
                              </button>
                            )}
                            {contacto.estado !== "DESHABILITADA" && (
                              <button onClick={(e) => { e.stopPropagation(); handleDeshabilitar(contacto.id); }} style={{ background: "#f44336", color: "white", border: "none", padding: "8px 14px", borderRadius: "40px", fontSize: "0.8rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", transition: "all 0.2s" }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#d32f2f"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "#f44336"; e.currentTarget.style.transform = "translateY(0)"; }}
                              >
                                <i className="fas fa-times" style={{ fontSize: "0.8rem" }}></i> Deshab.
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

          {/* PAGINACIÓN (igual) */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px" }}>
            <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 0} style={{ background: "white", border: "1px solid #e0e0e0", borderRadius: "40px", padding: "8px 16px", color: currentPage === 0 ? "#ccc" : "#5A0C28", cursor: currentPage === 0 ? "default" : "pointer", transition: "all 0.2s", fontWeight: 500 }}
                onMouseEnter={(e) => { if (currentPage !== 0) e.currentTarget.style.background = "#f5f5f5"; }}
                onMouseLeave={(e) => { if (currentPage !== 0) e.currentTarget.style.background = "white"; }}
              >
                ‹ Anterior
              </button>
              <div style={{ display: "flex", gap: "5px", margin: "0 10px" }}>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .slice(Math.max(0, currentPage - 2), Math.min(totalPages, currentPage + 3))
                  .map((page) => (
                    <button key={page} onClick={() => setCurrentPage(page - 1)} style={{ width: "36px", height: "36px", borderRadius: "50%", background: currentPage === page - 1 ? "#D4AF37" : "white", color: currentPage === page - 1 ? "#5A0C28" : "#5A0C28", border: currentPage === page - 1 ? "none" : "1px solid #e0e0e0", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                      onMouseEnter={(e) => { if (currentPage !== page - 1) { e.currentTarget.style.background = "#f5f5f5"; e.currentTarget.style.borderColor = "#D4AF37"; } }}
                      onMouseLeave={(e) => { if (currentPage !== page - 1) { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#e0e0e0"; } }}
                    >
                      {page}
                    </button>
                  ))}
              </div>
              <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage + 1 >= totalPages} style={{ background: "white", border: "1px solid #e0e0e0", borderRadius: "40px", padding: "8px 16px", color: currentPage + 1 >= totalPages ? "#ccc" : "#5A0C28", cursor: currentPage + 1 >= totalPages ? "default" : "pointer", transition: "all 0.2s", fontWeight: 500 }}
                onMouseEnter={(e) => { if (currentPage + 1 < totalPages) e.currentTarget.style.background = "#f5f5f5"; }}
                onMouseLeave={(e) => { if (currentPage + 1 < totalPages) e.currentTarget.style.background = "white"; }}
              >
                Siguiente ›
              </button>
            </div>
            <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
              Mostrando {contactos.length > 0 ? currentPage * itemsPerPage + 1 : 0}-{Math.min(currentPage * itemsPerPage + contactos.length, totalElements)} de {totalElements}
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
        confirmText="Sí, deshabilitar"
        cancelText="Cancelar"
        type={confirmType}
      />
    </div>
  );
}