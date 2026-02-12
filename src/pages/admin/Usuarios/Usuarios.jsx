import { useEffect, useState } from "react";
import {
  getUsuarios,
  crearUsuario,
  actualizarUsuario,
  desactivarUsuario,
  activarUsuario,
  eliminarUsuario
} from "../../../api/usuarios.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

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
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    rol: "USER"
  });

  const cargarUsuarios = async () => {
    try {
      setLoading(true);
      const data = await getUsuarios();
      console.log("📊 Respuesta de usuarios (completa):", data);
      
      let usuarios = [];
      if (Array.isArray(data)) {
        usuarios = data;
      } else if (data?.content && Array.isArray(data.content)) {
        usuarios = data.content;
      }
      
      console.log("📋 Usuarios después de extracción:", usuarios);
      console.log("📋 Primer usuario:", usuarios[0]);
      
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

    // Filtro por estado
    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((u) => {
        if (statusFilter === "ACTIVO") return u.activo === true;
        if (statusFilter === "INACTIVO") return u.activo === false;
        if (statusFilter === "ADMIN") return u.rol === "ADMIN";
        if (statusFilter === "USER") return u.rol === "USER";
        return true;
      });
    }

    // Filtro por búsqueda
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
  const paginatedUsuarios = filteredUsuarios.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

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
      content.innerHTML = `
        <div class="glossary-entry">
          <strong>Email:</strong>
          <div class="content">${usuario.email || "-"}</div>
        </div>
        <div class="glossary-entry">
          <strong>Rol:</strong>
          <div class="content">
            <span class="role-${usuario.rol?.toLowerCase() || "user"}">
              ${usuario.rol || "USER"}
            </span>
          </div>
        </div>
        <div class="glossary-entry">
          <strong>Estado:</strong>
          <div class="content">
            <span style="color: ${usuario.activo ? '#2e7d32' : '#c62828'}; font-weight: bold;">
              ${usuario.activo ? "ACTIVO" : "INACTIVO"}
            </span>
          </div>
        </div>
      `;
    }

    if (actions) {
      actions.innerHTML = "";
      
      if (usuario.activo) {
        const btnDesactivar = document.createElement("button");
        btnDesactivar.className = "btn btn-desactivar";
        btnDesactivar.textContent = "Desactivar";
        btnDesactivar.onClick = () => handleDesactivar(usuario.id);
        actions.appendChild(btnDesactivar);
      } else {
        const btnActivar = document.createElement("button");
        btnActivar.className = "btn btn-activar";
        btnActivar.textContent = "Activar";
        btnActivar.onClick = () => handleActivar(usuario.id);
        actions.appendChild(btnActivar);
      }
    }
  };

  const handleDesactivar = async (id) => {
    if (confirm("¿Desactivar este usuario?")) {
      try {
        await desactivarUsuario(id);
        cargarUsuarios();
      } catch (e) {
        console.error("Error:", e);
      }
    }
  };

  const handleEditUsuario = (id, usuario) => {
    console.log("📝 Editar usuario:", usuario);
    
    // Rellenar el formulario con los datos del usuario
    setFormData({
      username: usuario.username,
      email: usuario.email,
      password: "",
      confirmPassword: "",
      rol: usuario.rol
    });
    
    // Marcar como modo edición con el ID
    setEditingId(id);
    
    // Mostrar el formulario
    setShowForm(true);
    setFormError("");
    setFormSuccess("");
    
    // Scroll al formulario
    setTimeout(() => {
      document.querySelector(".topline")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleActivar = async (id) => {
    if (confirm("¿Activar este usuario?")) {
      try {
        await activarUsuario(id);
        cargarUsuarios();
      } catch (e) {
        console.error("Error:", e);
      }
    }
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
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    // Validaciones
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

    // Para modo edición, validar solo si la contraseña se cambió
    if (!editingId) {
      // Modo creación - contraseña es obligatoria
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
      // Modo edición - validar contraseña solo si se cambió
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
        // Modo edición
        const datosEnvio = {
          username: formData.username,
          email: formData.email,
          rol: formData.rol
        };
        
        // Agregar password solo si se cambió
        if (formData.password && formData.password.trim()) {
          datosEnvio.password = formData.password;
        }
        
        await actualizarUsuario(editingId, datosEnvio);
        setFormSuccess("Usuario actualizado correctamente");
      } else {
        // Modo creación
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
    <div>
      {/* Encabezado */}
      <div className="topline">
        <div>
          <h1>Panel de Administración — Usuarios</h1>
          <div className="note">
            Gestiona los usuarios registrados del sistema.
          </div>
        </div>
           {/* BOTONES ACCIÓN */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn btn-revisar" onClick={() => {
            setShowForm(!showForm);
            if (showForm) {
              setEditingId(null);
              setFormData({ username: "", email: "", password: "", confirmPassword: "", rol: "USER" });
            }
          }} title={editingId ? "Cerrar edición" : "Crear nuevo usuario"} style={{ background: "var(--azul-oscuro)", color: "white" }}>
            <i className={`fas fa-${editingId ? "times" : "plus"}`}></i> {editingId ? "Cerrar" : "Nuevo Usuario"}
          </button>
                    <button className="btn btn-revisar" onClick={cargarUsuarios} title="Actualizar datos">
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
        {["TODOS", "ACTIVO", "INACTIVO", "ADMIN", "USER"].map((status) => (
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
            placeholder="Buscar usuarios..."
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

      {/* Formulario Crear Usuario */}
      {showForm && (
        <div style={{
          background: "white",
          padding: "30px",
          borderRadius: "8px",
          marginBottom: "20px",
          border: "2px solid var(--azul-oscuro)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
        }}>
          <h3 style={{ color: "var(--azul-oscuro)", marginTop: 0 }}>
            <i className={`fas fa-${editingId ? "edit" : "user-plus"}`}></i> {editingId ? "Editar Usuario" : "Crear Nuevo Usuario"}
          </h3>

          {formError && (
            <div style={{
              background: "rgba(244, 67, 54, 0.1)",
              border: "2px solid #f44336",
              color: "#c62828",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "15px"
            }}>
              <i className="fas fa-exclamation-circle"></i> {formError}
            </div>
          )}

          {formSuccess && (
            <div style={{
              background: "rgba(76, 175, 80, 0.1)",
              border: "2px solid #4CAF50",
              color: "#2e7d32",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "15px"
            }}>
              <i className="fas fa-check-circle"></i> {formSuccess}
            </div>
          )}

          <form onSubmit={handleFormSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: "var(--azul-oscuro)" }}>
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
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: "var(--azul-oscuro)" }}>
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
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: "var(--azul-oscuro)" }}>
                Contraseña *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleFormChange}
                placeholder="Mínimo 6 caracteres"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: "var(--azul-oscuro)" }}>
                Confirmar Contraseña *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleFormChange}
                placeholder="Confirmar contraseña"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: "var(--azul-oscuro)" }}>
                Rol *
              </label>
              <select
                name="rol"
                value={formData.rol}
                onChange={handleFormChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              >
                <option value="USER">Usuario Regular</option>
                <option value="ADMIN">Administrador</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <button
                type="submit"
                disabled={formLoading}
                style={{
                  background: "var(--azul-oscuro)",
                  color: "white",
                  padding: "12px 30px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: formLoading ? "not-allowed" : "pointer",
                  fontWeight: "600",
                  opacity: formLoading ? 0.6 : 1
                }}
              >
                <i className="fas fa-save"></i> {formLoading ? (editingId ? "Guardando..." : "Creando...") : (editingId ? "Actualizar" : "Crear Usuario")}
              </button>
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
                  background: "#999",
                  color: "white",
                  padding: "12px 30px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600"
                }}
              >
                <i className="fas fa-times"></i> Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabla */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
          <i className="fas fa-spinner fa-spin"></i> Cargando usuarios...
        </div>
      ) : paginatedUsuarios.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
          No hay usuarios para mostrar
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsuarios.map((usuario) => (
                  <tr
                    key={usuario.id}
                    onClick={() => handleSelectUsuario(usuario)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{usuario.username || usuario.nombreUsuario || "Sin usuario"}</td>
                    <td>{usuario.email}</td>
                    <td>
                      <span className={`role-${usuario.rol?.toLowerCase() || "user"}`}>
                        {usuario.rol || "USER"}
                      </span>
                    </td>
                    <td>
                      <span style={{background: usuario.activo ? "#c8e6c9" : "#ffcccc", color: usuario.activo ? "#2e7d32" : "#c62828", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem", fontWeight: "bold" }}>
                        {usuario.activo ? "ACTIVO" : "INACTIVO"}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button
                          className="btn btn-editar"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditUsuario(usuario.id, usuario);
                          }}
                          title="Editar usuario"
                        >
                          <i className="fas fa-edit"></i> Editar
                        </button>
                        {usuario.activo ? (
                          <button
                            className="btn btn-desactivar"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDesactivar(usuario.id);
                            }}
                            title="Desactivar usuario"
                          >
                            <i className="fas fa-ban"></i> Desactivar
                          </button>
                        ) : (
                          <button
                            className="btn btn-activar"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleActivar(usuario.id);
                            }}
                            title="Activar usuario"
                          >
                            <i className="fas fa-check"></i> Activar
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
              Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredUsuarios.length)} de {filteredUsuarios.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
