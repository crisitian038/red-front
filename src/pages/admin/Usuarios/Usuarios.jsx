import { use, useEffect, useState } from "react";
import {
  getUsuarios,
  crearUsuario,
  actualizarUsuario,
  desactivarUsuario,
  activarUsuario,
  eliminarUsuario
} from "../../../api/usuarios.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import ConfirmModal from "../../../components/ConfirmModal";

const ITEMS_PER_PAGE = 10;

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [filteredUsuarios, setFilteredUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsuario, setSelectedUsuario] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    rol: "USER"
  });

  // Estados para el modal de confirmación
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [confirmTitle, setConfirmTitle] = useState("");
  const [confirmMessage, setConfirmMessage] = useState("");
  const [confirmType, setConfirmType] = useState("danger");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getEstadoUsuarioColor = (activo) => {
    return activo
      ? { background: "#e6f7e6", color: "#2e7d32", border: "#4CAF50" }
      : { background: "#ffe9e9", color: "#c62828", border: "#f44336" };
  };

  const getRolColor = (rol) => {
    switch (rol) {
      case "ADMIN":
        return { background: "#e3f2fd", color: "#1565c0", border: "#2196f3" };
      case "USER":
        return { background: "#f3e5f5", color: "#6a1b9a", border: "#9c27b0" };
      default:
        return { background: "#eeeeee", color: "#424242", border: "#9e9e9e" };
    }
  };

  const cargarUsuarios = async () => {
    try {
      setLoading(true);
      const data = await getUsuarios();
      let usuarios = [];
      if (Array.isArray(data)) {
        usuarios = data;
      } else if (data?.content && Array.isArray(data.content)) {
        usuarios = data.content;
      }
      setUsuarios(usuarios);
    } catch (e) {
      console.error("Error cargando usuarios:", e);
      setUsuarios([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // Filtrar usuarios
  useEffect(() => {
    let filtered = usuarios;
    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((u) => {
        if (statusFilter === "ACTIVO") return u.activo === true;
        if (statusFilter === "INACTIVO") return u.activo === false;
        if (statusFilter === "ADMIN") return u.rol === "ADMIN";
        if (statusFilter === "USER") return u.rol === "USER";
        return true;
      });
    }
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.username?.toLowerCase().includes(searchLower) ||
          u.email?.toLowerCase().includes(searchLower)
      );
    }
    setFilteredUsuarios(filtered);
    setCurrentPage(1);
  }, [usuarios, statusFilter, searchTerm]);

  // Paginación
  const totalPages = Math.ceil(filteredUsuarios.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedUsuarios = filteredUsuarios.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleSelectUsuario = (usuario) => {
    setSelectedUsuario(usuario);
    updateSidebar(usuario);
  };

  const updateSidebar = (usuario) => {
    const sidebar = document.getElementById("sidebar-admin");
    if (!sidebar) return;

    const title = sidebar.querySelector(".sidebar-title");
    const subtitle = sidebar.querySelector(".sidebar-subtitle");
    const content = sidebar.querySelector(".glossary-content");
    const actions = document.getElementById("sidebar-actions");

    if (title) title.textContent = "Detalles del Usuario";
    if (subtitle) subtitle.textContent = usuario.username || "Sin nombre";

    if (content) {
      const rolColor = getRolColor(usuario.rol);
      const estadoColor = getEstadoUsuarioColor(usuario.activo);

      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${usuario.email || "-"}</div>
        </div>
        <div class="glossary-entry" style="display: flex; align-items: center; justify-content: space-between; margin-top: 8px;">
          <strong style="color: #5A0C28;">Rol:</strong>
          <span style="
            background: ${rolColor.background};
            color: ${rolColor.color};
            padding: 6px 16px;
            border-radius: 40px;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            border: 1px solid ${rolColor.border}40;
            display: inline-block;
          ">
            ${usuario.rol || "USER"}
          </span>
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
            ${usuario.activo ? "ACTIVO" : "INACTIVO"}
          </span>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      if (usuario.activo) {
        const btnDesactivar = document.createElement("button");
        btnDesactivar.className = "btn btn-desactivar";
        btnDesactivar.textContent = "Desactivar";
        btnDesactivar.onclick = () => handleDesactivar(usuario.id);
        actions.appendChild(btnDesactivar);
      } else {
        const btnActivar = document.createElement("button");
        btnActivar.className = "btn btn-activar";
        btnActivar.textContent = "Activar";
        btnActivar.onclick = () => handleActivar(usuario.id);
        actions.appendChild(btnActivar);
      }
    }
  };

  const openConfirmModal = (title, message, onConfirm, type = "danger") => {
    setConfirmTitle(title);
    setConfirmMessage(message);
    setConfirmAction(() => onConfirm);
    setConfirmType(type);
    setConfirmModalOpen(true);
  };

  const handleDesactivar = (id) => {
    openConfirmModal(
      "Desactivar Usuario",
      "¿Estás seguro de que deseas desactivar este usuario?",
      async () => {
        try {
          await desactivarUsuario(id);
          await cargarUsuarios();
        } catch (e) {
          console.error("Error:", e);
        }
      },
      "danger"
    );
  };

  const handleActivar = (id) => {
    openConfirmModal(
      "Activar Usuario",
      "¿Estás seguro de que deseas activar este usuario?",
      async () => {
        try {
          await activarUsuario(id);
          await cargarUsuarios();
        } catch (e) {
          console.error("Error:", e);
        }
      },
      "success"
    );
  };

  const handleEditUsuario = (id, usuario) => {
    setFormData({
      username: usuario.username,
      email: usuario.email,
      password: "",
      confirmPassword: "",
      rol: usuario.rol
    });
    setEditingId(id);
    setShowForm(true);
    setFormError("");
    setFormSuccess("");
    setTimeout(() => {
      document.querySelector(".topline")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleExportarExcel = () => {
    const dataToExport = filteredUsuarios.map((u) => ({
      Usuario: u.username,
      Email: u.email,
      Rol: u.rol,
      Estado: u.activo ? "ACTIVO" : "INACTIVO",
    }));
    exportToExcel(dataToExport, `Usuarios_${new Date().toISOString().split('T')[0]}`);
  };

  const handleExportarPDF = () => {
    const dataToExport = filteredUsuarios.map((u) => ({
      Usuario: u.username,
      Email: u.email,
      Rol: u.rol,
      Estado: u.activo ? "ACTIVO" : "INACTIVO",
    }));
    exportToPDF(dataToExport, `Usuarios_${new Date().toISOString().split('T')[0]}`, "Reporte de Usuarios");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!formData.username.trim()) {
      setFormError("El nombre de usuario es requerido");
      return;
    }
    if (!formData.email.trim()) {
      setFormError("El email es requerido");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormError("Email inválido");
      return;
    }

    if (!editingId) {
      if (!formData.password.trim()) {
        setFormError("La contraseña es requerida");
        return;
      }
      if (formData.password.length < 6) {
        setFormError("La contraseña debe tener al menos 6 caracteres");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setFormError("Las contraseñas no coinciden");
        return;
      }
    } else {
      if (formData.password && formData.password.trim()) {
        if (formData.password.length < 6) {
          setFormError("La contraseña debe tener al menos 6 caracteres");
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setFormError("Las contraseñas no coinciden");
          return;
        }
      }
    }

    try {
      setFormLoading(true);
      if (editingId) {
        const datosEnvio = {
          username: formData.username,
          email: formData.email,
          rol: formData.rol
        };
        if (formData.password && formData.password.trim()) {
          datosEnvio.password = formData.password;
        }
        await actualizarUsuario(editingId, datosEnvio);
        setFormSuccess("Usuario actualizado correctamente");
      } else {
        const datosEnvio = {
          username: formData.username,
          email: formData.email,
          password: formData.password,
          rol: formData.rol
        };
        await crearUsuario(datosEnvio);
        setFormSuccess("Usuario creado correctamente");
      }

      setFormData({ username: "", email: "", password: "", confirmPassword: "", rol: "USER" });
      setEditingId(null);
      setTimeout(() => {
        setShowForm(false);
        cargarUsuarios();
      }, 1500);
    } catch (error) {
      console.error("❌ Error completo al guardar usuario:", error);
      let errorMsg = editingId ? "Error al actualizar usuario" : "Error al crear usuario";
      if (error.response?.status === 403) {
        errorMsg = "No tienes permisos. Debes tener rol ADMIN.";
      } else if (error.response?.status === 400) {
        errorMsg = error.response?.data?.message || "Datos inválidos";
      } else if (error.response?.status === 409) {
        errorMsg = "El usuario o email ya existe";
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      }
      setFormError(errorMsg);
    } finally {
      setFormLoading(false);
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
            Panel de Administración — Usuarios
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
            Gestiona los usuarios registrados del sistema.
          </div>
        </div>

        {/* BOTONES ACCIÓN */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => {
              setShowForm(!showForm);
              if (showForm) {
                setEditingId(null);
                setFormData({ username: "", email: "", password: "", confirmPassword: "", rol: "USER" });
              }
            }}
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
            {showForm ? "Cerrar" : "Nuevo Usuario"}
          </button>

          <button
            onClick={cargarUsuarios}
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

      {/* FILTROS DE ESTADO */}
      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "25px"
      }}>
        {["TODOS", "ACTIVO", "INACTIVO", "ADMIN", "USER"].map((status) => (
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
            placeholder="Buscar usuarios..."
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
      </div>

      {/* FORMULARIO CREAR/EDITAR USUARIO */}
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
            <i className={`fas fa-${editingId ? "edit" : "user-plus"}`} style={{ color: "#D4AF37" }}></i>
            {editingId ? "Editar Usuario" : "Crear Nuevo Usuario"}
          </h3>

          {formError && (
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
              <span>{formError}</span>
            </div>
          )}

          {formSuccess && (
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
              <span>{formSuccess}</span>
            </div>
          )}

          <form onSubmit={handleFormSubmit} style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: "20px"
          }}>
            {/* Usuario */}
            <div>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Nombre de Usuario *
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleFormChange}
                placeholder="usuario123"
                required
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

            {/* Email */}
            <div>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="usuario@ejemplo.com"
                required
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

{/* Contraseña */}
<div>
  <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
    Contraseña {editingId && "(dejar vacío para no cambiar)"} *
  </label>
  <div style={{ position: "relative" }}>
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      value={formData.password}
      onChange={handleFormChange}
      placeholder={editingId ? "Nueva contraseña" : "Mínimo 6 caracteres"}
      required={!editingId}
      style={{
        width: "100%",
        padding: "14px 50px 14px 16px",
        fontSize: "1rem",
        border: "1px solid #e0e0e0",
        borderRadius: "16px",
        outline: "none",
        transition: "border 0.2s, box-shadow 0.2s"
      }}
      onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
    />
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      style={{
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "#f5f5f5",
        border: "none",
        borderRadius: "50%",
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "#5A0C28",
        transition: "all 0.2s"
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "#e0e0e0"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "#f5f5f5"; }}
    >
      <i className={`fas fa-${showPassword ? "eye-slash" : "eye"}`}></i>
    </button>
  </div>
</div>

{/* Confirmar Contraseña */}
<div>
  <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
    Confirmar Contraseña *
  </label>
  <div style={{ position: "relative" }}>
    <input
      type={showConfirmPassword ? "text" : "password"}
      name="confirmPassword"
      value={formData.confirmPassword}
      onChange={handleFormChange}
      placeholder="Confirmar contraseña"
      required={!editingId || formData.password}
      style={{
        width: "100%",
        padding: "14px 50px 14px 16px",
        fontSize: "1rem",
        border: "1px solid #e0e0e0",
        borderRadius: "16px",
        outline: "none",
        transition: "border 0.2s, box-shadow 0.2s"
      }}
      onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
    />
    <button
      type="button"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      style={{
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "#f5f5f5",
        border: "none",
        borderRadius: "50%",
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "#5A0C28",
        transition: "all 0.2s"
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "#e0e0e0"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "#f5f5f5"; }}
    >
      <i className={`fas fa-${showConfirmPassword ? "eye-slash" : "eye"}`}></i>
    </button>
  </div>
</div>


            {/* Rol */}
            <div>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: "#5A0C28" }}>
                Rol *
              </label>
              <select
                name="rol"
                value={formData.rol}
                onChange={handleFormChange}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  fontSize: "1rem",
                  border: "1px solid #e0e0e0",
                  borderRadius: "16px",
                  outline: "none",
                  background: "white",
                  cursor: "pointer"
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <option value="USER">Usuario Regular</option>
                <option value="ADMIN">Administrador</option>
              </select>
            </div>

            {/* Botones */}
            <div style={{ display: "flex", gap: "15px", alignItems: "center", gridColumn: isMobile ? "1" : "1 / -1", justifyContent: "flex-end", marginTop: "10px" }}>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormError("");
                  setFormSuccess("");
                  setFormData({ username: "", email: "", password: "", confirmPassword: "", rol: "USER" });
                }}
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
                disabled={formLoading}
                style={{
                  background: formLoading ? "#ccc" : "#D4AF37",
                  border: "none",
                  color: "#5A0C28",
                  padding: "14px 32px",
                  borderRadius: "40px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: formLoading ? "default" : "pointer",
                  transition: "all 0.2s",
                  boxShadow: formLoading ? "none" : "0 8px 16px rgba(212,175,55,0.25)"
                }}
                onMouseEnter={(e) => {
                  if (!formLoading) {
                    e.currentTarget.style.background = "#C99B2E";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 16px 24px rgba(212,175,55,0.35)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!formLoading) {
                    e.currentTarget.style.background = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(212,175,55,0.25)";
                  }
                }}
              >
                {formLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    {editingId ? "Guardando..." : "Creando..."}
                  </>
                ) : (
                  <>
                    <i className="fas fa-save"></i>
                    {editingId ? "Actualizar" : "Crear Usuario"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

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
          <span style={{ color: "#5A0C28", fontSize: "1.1rem" }}>Cargando usuarios...</span>
        </div>
      ) : paginatedUsuarios.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px",
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
        }}>
          <i className="fas fa-users" style={{ fontSize: "3rem", color: "#D4AF37", marginBottom: "20px", display: "block" }}></i>
          <h3 style={{ fontSize: "1.5rem", color: "#5A0C28", marginBottom: "10px" }}>No hay usuarios para mostrar</h3>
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
              minWidth: "800px"
            }}>
              <thead>
                <tr style={{ background: "#5A0C28", color: "white" }}>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Usuario</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Email</th>
                  <th style={{ padding: "16px", textAlign: "left", fontWeight: 600, fontSize: "0.9rem" }}>Rol</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Estado</th>
                  <th style={{ padding: "16px", textAlign: "center", fontWeight: 600, fontSize: "0.9rem" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsuarios.map((usuario, idx) => {
                  const rolColor = getRolColor(usuario.rol);
                  const estadoColor = getEstadoUsuarioColor(usuario.activo);
                  return (
                    <tr
                      key={usuario.id}
                      onClick={() => handleSelectUsuario(usuario)}
                      style={{
                        background: idx % 2 === 0 ? "#fafafc" : "white",
                        cursor: "pointer",
                        borderBottom: "1px solid rgba(212,175,55,0.1)",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                      onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? "#fafafc" : "white"}
                    >
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{usuario.username || usuario.nombreUsuario || "Sin usuario"}</td>
                      <td style={{ padding: "16px", fontSize: "0.95rem", color: "#374151" }}>{usuario.email}</td>
                      <td style={{ padding: "16px", fontSize: "0.95rem" }}>
                        <span style={{
                          background: rolColor.background,
                          color: rolColor.color,
                          padding: "6px 16px",
                          borderRadius: "40px",
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          letterSpacing: "0.5px",
                          border: `1px solid ${rolColor.border}40`,
                          display: "inline-block"
                        }}>
                          {usuario.rol || "USER"}
                        </span>
                      </td>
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
                          {usuario.activo ? "ACTIVO" : "INACTIVO"}
                        </span>
                      </td>
                      <td style={{ padding: "16px", textAlign: "center" }}>
                        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditUsuario(usuario.id, usuario);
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
                          {usuario.activo ? (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDesactivar(usuario.id);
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
                              <i className="fas fa-ban"></i> Desactivar
                            </button>
                          ) : (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleActivar(usuario.id);
                              }}
                              style={{
                                background: "#4CAF50",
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
                              onMouseEnter={(e) => { e.currentTarget.style.background = "#43a047"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "#4CAF50"; e.currentTarget.style.transform = "translateY(0)"; }}
                            >
                              <i className="fas fa-check"></i> Activar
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
              Mostrando {filteredUsuarios.length > 0 ? startIndex + 1 : 0}-
              {Math.min(startIndex + ITEMS_PER_PAGE, filteredUsuarios.length)} de {filteredUsuarios.length}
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
        confirmText="Sí, continuar"
        cancelText="Cancelar"
        type={confirmType}
      />
    </div>
  );
}