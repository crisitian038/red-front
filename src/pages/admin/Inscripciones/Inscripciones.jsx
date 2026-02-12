import { useEffect, useState } from "react";
import {
    getInscripciones,
    aprobarInscripcion,
    rechazarInscripcion
} from "../../../api/inscripciones.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function Inscripciones() {
    const [inscripciones, setInscripciones] = useState([]);
    const [filteredInscripciones, setFilteredInscripciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState("TODOS");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedInscripcion, setSelectedInscripcion] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const cargarInscripciones = async () => {
        try {
            setLoading(true);
            const data = await getInscripciones();
            setInscripciones(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error("Error cargando inscripciones:", e);
            setError("Error al cargar inscripciones");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarInscripciones();
    }, []);

    // Filtrar inscripciones
    useEffect(() => {
        let filtered = inscripciones;

        // Filtro por estado
        if (statusFilter !== "TODOS") {
            filtered = filtered.filter((i) => i.estado === statusFilter);
        }

        // Filtro por búsqueda
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            filtered = filtered.filter(
                (i) =>
                    i.nombreCompleto?.toLowerCase().includes(searchLower) ||
                    i.email?.toLowerCase().includes(searchLower) ||
                    i.carrera?.toLowerCase().includes(searchLower)
            );
        }

        setFilteredInscripciones(filtered);
        setCurrentPage(1);
    }, [inscripciones, statusFilter, searchTerm]);

    // Paginación
    const totalPages = Math.ceil(filteredInscripciones.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedInscripciones = filteredInscripciones.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    // Función para obtener colores según el estado
    const getEstadoColor = (estado) => {
        switch (estado) {
            case "INSCRITO":
                return { background: "#c8e6c9", color: "#2e7d32" };
            case "RECHAZADA":
                return { background: "#ffcccc", color: "#c62828" };
            case "EN_PROCESO":
                return { background: "#fff3cd", color: "#856404" };
            case "CANCELADA":
                return { background: "#f5f5f5", color: "#757575" };
            default:
                return { background: "#e3f2fd", color: "#1565c0" };
        }
    };

    const handleSelectInscripcion = (inscripcion) => {
        setSelectedInscripcion(inscripcion);
        updateSidebar(inscripcion);
    };

    const updateSidebar = (inscripcion) => {
        const sidebar = document.getElementById("sidebar-admin");
        if (!sidebar) return;

        const title = sidebar.querySelector(".sidebar-title");
        const subtitle = sidebar.querySelector(".sidebar-subtitle");
        const content = sidebar.querySelector(".glossary-content");
        const actions = document.getElementById("sidebar-actions");

        if (title) title.textContent = "Detalles de Inscripción";
        if (subtitle) subtitle.textContent = inscripcion.nombreCompleto || "Sin nombre";

        if (content) {
            content.innerHTML = `
                <div class="glossary-entry">
                    <strong>Email:</strong>
                    <div class="content">${inscripcion.email || "-"}</div>
                </div>
                <div class="glossary-entry">
                    <strong>Carrera:</strong>
                    <div class="content">${inscripcion.carrera || "-"}</div>
                </div>
                <div class="glossary-entry">
                    <strong>Estado:</strong>
                    <div class="content">
                        <span style="
                            background: ${getEstadoColor(inscripcion.estado).background};
                            color: ${getEstadoColor(inscripcion.estado).color};
                            padding: 4px 12px;
                            border-radius: 20px;
                            font-size: 0.8rem;
                            font-weight: bold;
                            display: inline-block;
                        ">
                            ${inscripcion.estado || "PENDIENTE"}
                        </span>
                    </div>
                </div>
                <div class="glossary-entry">
                    <strong>Teléfono:</strong>
                    <div class="content">${inscripcion.telefono || "-"}</div>
                </div>
            `;
        }

        if (actions) {
            actions.innerHTML = "";
            
            if (inscripcion.estado !== "INSCRITO") {
                const btnAprobar = document.createElement("button");
                btnAprobar.className = "btn";
                btnAprobar.innerHTML = '<i class="fas fa-check"></i> Aprobar';
                btnAprobar.style.background = "#4CAF50";
                btnAprobar.style.color = "white";
                btnAprobar.style.margin = "5px";
                btnAprobar.onclick = () => handleAprobar(inscripcion.id);
                actions.appendChild(btnAprobar);
            }

            if (inscripcion.estado !== "RECHAZADA") {
                const btnRechazar = document.createElement("button");
                btnRechazar.className = "btn";
                btnRechazar.innerHTML = '<i class="fas fa-times"></i> Rechazar';
                btnRechazar.style.background = "#f44336";
                btnRechazar.style.color = "white";
                btnRechazar.style.margin = "5px";
                btnRechazar.onclick = () => handleRechazar(inscripcion.id);
                actions.appendChild(btnRechazar);
            }
        }
    };

    const handleAprobar = async (id) => {
        if (confirm("¿Aprobar esta inscripción?")) {
            try {
                await aprobarInscripcion(id);
                setSuccess("Inscripción aprobada correctamente");
                setTimeout(() => setSuccess(""), 3000);
                cargarInscripciones();
            } catch (e) {
                console.error("Error:", e);
                setError("Error al aprobar inscripción");
                setTimeout(() => setError(""), 3000);
            }
        }
    };

    const handleRechazar = async (id) => {
        if (confirm("¿Rechazar esta inscripción?")) {
            try {
                await rechazarInscripcion(id);
                setSuccess("Inscripción rechazada correctamente");
                setTimeout(() => setSuccess(""), 3000);
                cargarInscripciones();
            } catch (e) {
                console.error("Error:", e);
                setError("Error al rechazar inscripción");
                setTimeout(() => setError(""), 3000);
            }
        }
    };

    const handleExportarExcel = () => {
        const dataToExport = filteredInscripciones.map((i) => ({
            Nombre: i.nombreCompleto,
            Email: i.email,
            Carrera: i.carrera,
            Estado: i.estado,
            Teléfono: i.telefono,
            Fecha: i.fechaCreacion,
        }));
        exportToExcel(dataToExport, `Inscripciones_${new Date().toISOString().split('T')[0]}`, "Inscripciones");
    };

    const handleExportarPDF = () => {
        const dataToExport = filteredInscripciones.map((i) => ({
            Nombre: i.nombreCompleto,
            Email: i.email,
            Carrera: i.carrera,
            Estado: i.estado,
            Teléfono: i.telefono,
            Fecha: i.fechaCreacion,
        }));
        exportToPDF(dataToExport, `Inscripciones_${new Date().toISOString().split('T')[0]}`, "Reporte de Inscripciones");
    };

    return (
        <div>
            {/* Encabezado */}
            <div className="topline">
                <div>
                    <h1>Panel de Administración — Inscripciones</h1>
                    <div className="note">
                        Gestiona el estado de todas las inscripciones recibidas.
                    </div>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                    <button className="btn btn-revisar" onClick={cargarInscripciones}>
                        <i className="fas fa-sync-alt"></i> Actualizar
                    </button>
                    <button className="btn btn-revisar" onClick={handleExportarExcel}>
                        <i className="fas fa-file-excel"></i> Excel
                    </button>
                    <button className="btn btn-revisar" onClick={handleExportarPDF}>
                        <i className="fas fa-file-pdf"></i> PDF
                    </button>
                </div>
            </div>

            {/* Alertas */}
            {error && <div style={{ background: "#ffebee", border: "1px solid #f44336", color: "#c62828", padding: "10px", borderRadius: "8px", marginBottom: "15px" }}>{error}</div>}
            {success && <div style={{ background: "#e8f5e9", border: "1px solid #4CAF50", color: "#2e7d32", padding: "10px", borderRadius: "8px", marginBottom: "15px" }}>{success}</div>}

            {/* Filtros de estado */}
            <div className="status-controls">
                {["TODOS", "EN_PROCESO", "INSCRITO", "CANCELADA"].map((status) => (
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
                        placeholder="Buscar en inscripciones..."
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
                    <i className="fas fa-spinner fa-spin"></i> Cargando inscripciones...
                </div>
            ) : paginatedInscripciones.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                    No hay inscripciones para mostrar
                </div>
            ) : (
                <>
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Carrera</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedInscripciones.map((inscripcion) => (
                                    <tr
                                        key={inscripcion.id}
                                        onClick={() => handleSelectInscripcion(inscripcion)}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <td>{inscripcion.nombreCompleto}</td>
                                        <td>{inscripcion.email}</td>
                                        <td>{inscripcion.carrera}</td>
                                        <td>
                                            <span style={{
                                                background: getEstadoColor(inscripcion.estado).background,
                                                color: getEstadoColor(inscripcion.estado).color,
                                                padding: "4px 12px",
                                                fontSize: "0.8rem",
                                                fontWeight: "bold",
                                                display: "inline-block",
                                                minWidth: "100px"
                                            }}>
                                                {inscripcion.estado || "PENDIENTE"}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                                                {inscripcion.estado !== "INSCRITO" && (
                                                    <button
                                                        className="btn btn-inscrito"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleAprobar(inscripcion.id);
                                                        }}
                                                        style={{
                                                            background: "#4CAF50",
                                                            color: "white",
                                                            border: "none",
                                                            padding: "8px 12px",
                                                            borderRadius: "4px",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "5px",
                                                            fontWeight: "600"
                                                        }}
                                                    >
                                                        <i className="fas fa-check"></i> Aprobar
                                                    </button>
                                                )}
                                                {inscripcion.estado !== "RECHAZADA" && (
                                                    <button
                                                        className="btn btn-cancelado"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRechazar(inscripcion.id);
                                                        }}
                                                        style={{
                                                            background: "#f44336",
                                                            color: "white",
                                                            border: "none",
                                                            padding: "8px 12px",
                                                            borderRadius: "4px",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "5px",
                                                            fontWeight: "600"
                                                        }}
                                                    >
                                                        <i className="fas fa-times"></i> Rechazar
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
                            Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredInscripciones.length)} de {filteredInscripciones.length}
                        </span>
                    </div>
                </>
            )}
        </div>
    );
}