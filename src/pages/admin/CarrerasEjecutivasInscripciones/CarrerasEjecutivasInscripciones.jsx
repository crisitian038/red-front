import { useEffect, useState } from "react";
import { listarCarrerasEjecutivasInscripciones, cambiarEstadoCarrerasEjecutivas, eliminarCarrerasEjecutivasInscripcion } from "../../../api/carrerasEjecutivas.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import ConfirmModal from "../../../components/ConfirmModal";

const ITEMS_PER_PAGE_OPTIONS = [10, 20, 50, 100, "Todos"];

export default function CarrerasEjecutivasInscripciones() {
  const [inscripciones, setInscripciones] = useState([]);
  const [filteredInscripciones, setFilteredInscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInscripcion, setSelectedInscripcion] = useState(null);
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
      case "INSCRITO":
        return { background: "#e6f7e6", color: "#2e7d32", border: "#4CAF50" };
      case "RECHAZADA":
        return { background: "#ffe9e9", color: "#c62828", border: "#f44336" };
      case "EN_PROCESO":
        return { background: "#fff8e1", color: "#b76e00", border: "#ffb300" };
      case "CANCELADA":
        return { background: "#f5f5f5", color: "#757575", border: "#9e9e9e" };
      default:
        return { background: "#e3f2fd", color: "#1565c0", border: "#2196f3" };
    }
  };

  useEffect(() => {
    cargarInscripciones();
  }, []);

  const cargarInscripciones = async () => {
    try {
      setLoading(true);
      const data = await listarCarrerasEjecutivasInscripciones();
      setInscripciones(data);
      aplicarFiltros(data);
    } catch (err) {
      setError("Error al cargar inscripciones: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    aplicarFiltros(inscripciones);
  }, [statusFilter, searchTerm]);

  const aplicarFiltros = (data) => {
    let filtered = data;

    if (statusFilter !== "TODOS") {
      filtered = filtered.filter((i) => i.estado === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (i) =>
          i.nombreCompleto?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          i.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          i.curp?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredInscripciones(filtered);
    setCurrentPage(1);
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoCarrerasEjecutivas(id, nuevoEstado);
      setSuccess(`Estado actualizado a ${nuevoEstado}`);
      cargarInscripciones();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Error al cambiar estado: " + err.message);
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleEliminar = (inscripcion) => {
    setSelectedInscripcion(inscripcion);
    setConfirmModalOpen(true);
    setConfirmTitle('Eliminar Inscripción');
    setConfirmMessage(`¿Estás seguro de que deseas eliminar la inscripción de ${inscripcion.nombreCompleto}?`);
    setConfirmType('danger');
    setConfirmAction(() => async () => {
      try {
        await eliminarCarrerasEjecutivasInscripcion(inscripcion.id);
        setSuccess('Inscripción eliminada correctamente');
        cargarInscripciones();
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError('Error al eliminar: ' + err.message);
        setTimeout(() => setError(""), 3000);
      }
    });
  };

  const totalPages = Math.ceil(filteredInscripciones.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = itemsPerPage === "Todos" ? filteredInscripciones.length : startIndex + itemsPerPage;
  const paginatedData = filteredInscripciones.slice(startIndex, endIndex);

  return (
    <div className="inscripciones-container">
      <h1 style={{ marginBottom: "20px", color: "#1a1a1a" }}>📋 Inscripciones - Carreras Ejecutivas</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="filters-section">
        <input
          type="text"
          placeholder="Buscar por nombre, email o CURP..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="filter-select"
        >
          <option value="TODOS">Todos los estados</option>
          <option value="EN_PROCESO">En Proceso</option>
          <option value="INSCRITO">Inscrito</option>
          <option value="RECHAZADA">Rechazada</option>
          <option value="CANCELADA">Cancelada</option>
        </select>

        <div className="export-buttons">
          <button onClick={() => exportToExcel(paginatedData, "carreras-ejecutivas-inscripciones")} className="btn-export">
            📊 Excel
          </button>
          <button onClick={() => exportToPDF(paginatedData, "carreras-ejecutivas-inscripciones")} className="btn-export">
            📄 PDF
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Cargando inscripciones...</div>
      ) : filteredInscripciones.length === 0 ? (
        <div className="no-data">No hay inscripciones que mostrar</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="inscripciones-table">
              <thead>
                <tr>
                  <th>Nombre Completo</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>CURP</th>
                  <th>Fecha Nacimiento</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((inscripcion) => (
                  <tr key={inscripcion.id}>
                    <td>{inscripcion.nombreCompleto}</td>
                    <td>{inscripcion.email}</td>
                    <td>{inscripcion.telefono}</td>
                    <td>{inscripcion.curp}</td>
                    <td>{inscripcion.fechaNacimiento}</td>
                    <td>
                      <span
                        className="estado-badge"
                        style={getEstadoColor(inscripcion.estado)}
                      >
                        {inscripcion.estado}
                      </span>
                    </td>
                    <td className="acciones">
                      <select
                        defaultValue="cambiar"
                        onChange={(e) => {
                          if (e.target.value !== "cambiar") {
                            handleCambiarEstado(inscripcion.id, e.target.value);
                          }
                        }}
                        className="action-select"
                      >
                        <option value="cambiar">Cambiar Estado</option>
                        <option value="EN_PROCESO">En Proceso</option>
                        <option value="INSCRITO">Inscrito</option>
                        <option value="RECHAZADA">Rechazada</option>
                        <option value="CANCELADA">Cancelada</option>
                      </select>
                      <button
                        onClick={() => handleEliminar(inscripcion)}
                        className="btn-delete"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination-section">
            <div className="pagination-info">
              Mostrando {startIndex + 1} a {Math.min(endIndex, filteredInscripciones.length)} de {filteredInscripciones.length}
            </div>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(e.target.value === "Todos" ? "Todos" : parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="items-select"
            >
              {ITEMS_PER_PAGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <div className="pagination-buttons">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                ← Anterior
              </button>
              <span>{currentPage} de {totalPages}</span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || filteredInscripciones.length === 0}
              >
                Siguiente →
              </button>
            </div>
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={confirmAction}
        title={confirmTitle}
        message={confirmMessage}
        type={confirmType}
      />
    </div>
  );
}
