import { useEffect, useState, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../../../api/dashboard.service.js";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import styles from "./DashboardCompleto.module.css";

const COLORES_PROGRAMA = {
  "Inglés": "#3b82f6",
  "Titulación": "#8b5cf6",
  "Carreras Ejecutivas": "#ec4899",
  "Bachillerato 286": "#f59e0b",
  "General": "#10b981"
};

export default function DashboardCompleto() {
  const [stats, setStats] = useState({
    usuarios: 0,
    inscripcionesTotal: 0,
    inscripciones: [],
    programas: { ingles: 0, titulacion: 0, carrerasEjecutivas: 0, bachillerato286: 0, general: 0 },
    noticias: 0,
    contactos: 0,
    bachilleratos: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroPrograma, setFiltroPrograma] = useState("TODOS");

  // Referencias para los gráficos
  const barChartRef = useRef(null);
  const pieChartRef = useRef(null);

  useEffect(() => {
    load();
    const interval = setInterval(load, 60000);
    return () => clearInterval(interval);
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Normalizar estado (PENDIENTE → EN_PROCESO)
  const normalizarEstado = (estado) => {
    if (!estado) return "PENDIENTE";
    const upper = estado.toUpperCase();
    if (upper === "PENDIENTE") return "EN_PROCESO";
    return upper;
  };

  // Filtrar inscripciones por programa
  const inscripcionesFiltradas = useMemo(() => {
    if (filtroPrograma === "TODOS") return stats.inscripciones;
    return stats.inscripciones.filter(i => i.programa === filtroPrograma);
  }, [stats.inscripciones, filtroPrograma]);

  const inscripcionesEnProceso = useMemo(
    () => inscripcionesFiltradas.filter(i => normalizarEstado(i.estado) === "EN_PROCESO"),
    [inscripcionesFiltradas]
  );
  const inscritosAprobados = useMemo(
    () => inscripcionesFiltradas.filter(i => normalizarEstado(i.estado) === "INSCRITO"),
    [inscripcionesFiltradas]
  );
  const rechazados = useMemo(
    () => inscripcionesFiltradas.filter(i => normalizarEstado(i.estado) === "RECHAZADA"),
    [inscripcionesFiltradas]
  );

  // Datos por programa (sin filtrar, ya que son agregados)
  const datosPrograma = useMemo(() => {
    return Object.entries(stats.programas)
      .map(([key, value]) => {
        const labels = {
          ingles: "Inglés",
          titulacion: "Titulación",
          carrerasEjecutivas: "Carr. Ejecutivas",
          bachillerato286: "Bach. 286",
          general: "General"
        };
        return {
          nombre: labels[key] || key,
          inscripciones: value,
          fill: COLORES_PROGRAMA[labels[key]] || "#6b7280"
        };
      })
      .filter(d => d.inscripciones > 0);
  }, [stats.programas]);

  // Distribución de estados (filtrada)
  const estadoData = useMemo(() => [
    { nombre: "Inscritos", valor: inscritosAprobados.length, color: "#10b981" },
    { nombre: "En Proceso", valor: inscripcionesEnProceso.length, color: "#f59e0b" },
    { nombre: "Rechazados", valor: rechazados.length, color: "#ef4444" },
  ], [inscritosAprobados, inscripcionesEnProceso, rechazados]);

  // Últimas inscripciones (filtradas)
  const ultimasInscripciones = useMemo(() => {
    return inscripcionesFiltradas
      .sort((a, b) => new Date(b.fechaRegistro) - new Date(a.fechaRegistro))
      .slice(0, 15);
  }, [inscripcionesFiltradas]);

  const getEstadoStyle = (estado) => {
    const es = estado?.toUpperCase();
    if (es === "INSCRITO") return { bg: "#d1fae5", text: "#065f46", border: "#10b981" };
    if (es === "EN_PROCESO" || es === "PENDIENTE") return { bg: "#fef3c7", text: "#78350f", border: "#f59e0b" };
    if (es === "RECHAZADA") return { bg: "#fee2e2", text: "#7f1d1d", border: "#ef4444" };
    return { bg: "#f3f4f6", text: "#374151", border: "#d1d5db" };
  };

  // Exportar tabla de últimas inscripciones
  const exportarTabla = (formato) => {
    const data = ultimasInscripciones.map(i => ({
      Nombre: i.nombreCompleto,
      Email: i.email,
      Programa: i.programa || "General",
      Carrera: i.carrera || "N/A",
      Estado: i.estado || "Pendiente",
      Fecha: new Date(i.fechaRegistro).toLocaleDateString('es-MX')
    }));
    if (formato === "excel") {
      exportToExcel(data, `ultimas-inscripciones_${new Date().toISOString().split('T')[0]}`);
    } else {
      exportToPDF(data, `ultimas-inscripciones_${new Date().toISOString().split('T')[0]}`, "Últimas 15 inscripciones");
    }
  };

  // Exportar ambas gráficas a un solo PDF
  const exportarGraficasAPDF = async () => {
    if (!barChartRef.current || !pieChartRef.current) return;

    try {
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Capturar gráfico de barras
      const barCanvas = await html2canvas(barChartRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
      });
      const barImgData = barCanvas.toDataURL("image/png");

      // Capturar gráfico de pastel
      const pieCanvas = await html2canvas(pieChartRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
      });
      const pieImgData = pieCanvas.toDataURL("image/png");

      // Título
      pdf.setFontSize(16);
      pdf.setTextColor(90, 12, 40); // #5A0C28
      pdf.text("Dashboard - Reporte de Gráficas", pageWidth / 2, 15, { align: "center" });

      // Fecha
      pdf.setFontSize(10);
      pdf.setTextColor(100, 100, 100);
      pdf.text(
        `Generado: ${new Date().toLocaleDateString("es-MX")}`,
        pageWidth / 2,
        22,
        { align: "center" }
      );

      // Primer gráfico
      const imgWidth = pageWidth - 40; // márgenes de 20mm
      const barImgHeight = (barCanvas.height * imgWidth) / barCanvas.width;
      pdf.addImage(barImgData, "PNG", 20, 30, imgWidth, barImgHeight);

      // Segundo gráfico (nueva página)
      pdf.addPage();
      pdf.setFontSize(16);
      pdf.setTextColor(90, 12, 40);
      pdf.text("Distribución de Estados", pageWidth / 2, 15, { align: "center" });

      const pieImgHeight = (pieCanvas.height * imgWidth) / pieCanvas.width;
      pdf.addImage(pieImgData, "PNG", 20, 30, imgWidth, pieImgHeight);

      pdf.save(`graficas-dashboard_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("Error al exportar gráficas:", error);
      alert("Error al exportar gráficas. Intenta de nuevo.");
    }
  };

  if (loading) {
    return (
      <div className={styles.skeletonGrid}>
        {[...Array(7)].map((_, i) => (
          <div key={i} className={styles.skeletonCard} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Red Educativa México - Análisis General de Plataforma</p>
        </div>
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <button onClick={load} className={styles.btnPrimary} aria-label="Actualizar datos">
            <i className="fas fa-sync-alt"></i> Actualizar
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          background: "#fee2e2",
          border: "2px solid #fca5a5",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "20px",
          color: "#b91c1c",
          fontWeight: 600
        }}>
          <i className="fas fa-exclamation-triangle" style={{ marginRight: "8px" }}></i>
          {error}
        </div>
      )}

      {/* KPIs Generales */}
      <div className={styles.kpiGrid}>
        {[
          { icon: "fas fa-users", titulo: "Usuarios", valor: stats.usuarios, color: "#667eea" },
          { icon: "fas fa-pencil-alt", titulo: "Inscripciones", valor: stats.inscripcionesTotal, color: "#f5576c" },
          { icon: "fas fa-envelope", titulo: "Contactos", valor: stats.contactos, color: "#06b6d4" },
          { icon: "fas fa-newspaper", titulo: "Noticias", valor: stats.noticias, color: "#8b5cf6" },
        ].map((item, idx) => (
          <div
            key={idx}
            className={styles.kpiCard}
            style={{ borderColor: item.color }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = item.color}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "transparent"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p>{item.titulo}</p>
                <h2 style={{ color: item.color }}>{item.valor}</h2>
              </div>
              <i className={`${item.icon} ${styles.kpiIcon}`} style={{ color: item.color }}></i>
            </div>
          </div>
        ))}
      </div>

      {/* Sección de Estado de Inscripciones */}
      <div className={styles.section}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "15px", marginBottom: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
              <i className="fas fa-chart-pie"></i> Estado de Inscripciones
            </h2>
            <p style={{ color: "#6b7280", fontSize: "0.95rem", margin: 0 }}>
              {filtroPrograma === "TODOS" 
                ? "Distribución general de todas las inscripciones." 
                : `Distribución para el programa: ${filtroPrograma}.`}
            </p>
          </div>
          <select
            value={filtroPrograma}
            onChange={(e) => setFiltroPrograma(e.target.value)}
            style={{
              padding: "6px 12px",
              borderRadius: "40px",
              border: "1px solid #e0e0e0",
              background: "white",
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "#5A0C28",
              outline: "none",
              cursor: "pointer",
              width: "auto",
              minWidth: "140px"
            }}
            aria-label="Filtrar por programa"
          >
            <option value="TODOS">Todos los programas</option>
            <option value="Inglés">Inglés</option>
            <option value="Titulación">Titulación</option>
            <option value="Carreras Ejecutivas">Carreras Ejecutivas</option>
            <option value="Bachillerato 286">Bachillerato 286</option>
            <option value="General">General</option>
          </select>
        </div>
        <div className={styles.kpiGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {[
            { icon: "fas fa-check-circle", titulo: "Aprobadas", valor: inscritosAprobados.length, color: "#10b981" },
            { icon: "fas fa-hourglass-half", titulo: "En Proceso", valor: inscripcionesEnProceso.length, color: "#f59e0b" },
            { icon: "fas fa-times-circle", titulo: "Rechazadas", valor: rechazados.length, color: "#ef4444" },
          ].map((item, idx) => (
            <div
              key={idx}
              className={styles.kpiCard}
              style={{ borderColor: item.color }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = item.color}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "transparent"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <p>{item.titulo}</p>
                  <h2 style={{ color: item.color }}>{item.valor}</h2>
                </div>
                <i className={`${item.icon} ${styles.kpiIcon}`} style={{ color: item.color }}></i>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Programas */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <i className="fas fa-book-open"></i> Inscripciones por Programa
        </h2>
        <div className={styles.programGrid}>
          {[
            { nombre: "Inglés", valor: stats.programas.ingles, color: "#3b82f6" },
            { nombre: "Titulación", valor: stats.programas.titulacion, color: "#8b5cf6" },
            { nombre: "Ejecutivas", valor: stats.programas.carrerasEjecutivas, color: "#ec4899" },
            { nombre: "Bach. 286", valor: stats.programas.bachillerato286, color: "#f59e0b" },
            { nombre: "General", valor: stats.programas.general, color: "#10b981" }
          ].map((programa) => (
            <div
              key={programa.nombre}
              className={styles.programCard}
              style={{
                background: `linear-gradient(135deg, ${programa.color}15 0%, ${programa.color}05 100%)`,
                borderColor: `${programa.color}40`,
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 12px 24px ${programa.color}30`}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}
            >
              <h3 style={{ color: programa.color }}>{programa.valor}</h3>
              <p>{programa.nombre}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Gráficos */}
      <div className={styles.chartGrid}>
        {datosPrograma.length > 0 && (
          <div className={styles.chartContainer} ref={barChartRef}>
            <h3 className={styles.chartTitle}>Inscripciones por Programa</h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={datosPrograma} margin={{ bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="nombre" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="inscripciones" radius={[8, 8, 0, 0]} fill="#D4AF37" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {estadoData.some(e => e.valor > 0) && (
          <div className={styles.chartContainer} ref={pieChartRef}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 className={styles.chartTitle}>Distribución de Estados</h3>
              <button
                onClick={exportarGraficasAPDF}
                className={styles.btnOutline}
                style={{ marginLeft: "10px", padding: "6px 12px", fontSize: "0.8rem" }}
                aria-label="Exportar gráficas a PDF"
              >
                <i className="fas fa-file-pdf" style={{ color: "#c62828", marginRight: "5px" }}></i>
                Exportar gráficas (PDF)
              </button>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={estadoData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ nombre, valor }) => `${nombre}: ${valor}`}
                  outerRadius={100}
                  dataKey="valor"
                >
                  {estadoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Últimas Inscripciones */}
      {ultimasInscripciones.length > 0 && (
        <div className={styles.section}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "15px" }}>
            <h3 className={styles.sectionTitle} style={{ margin: 0 }}>
              <i className="fas fa-clock"></i> Últimas 15 Inscripciones
            </h3>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => exportarTabla("excel")} className={styles.btnOutline} aria-label="Exportar a Excel">
                <i className="fas fa-file-excel" style={{ color: "#2e7d32" }}></i> Excel
              </button>
              <button onClick={() => exportarTabla("pdf")} className={styles.btnOutline} aria-label="Exportar a PDF">
                <i className="fas fa-file-pdf" style={{ color: "#c62828" }}></i> PDF
              </button>
              <Link to="/admin/inscripciones" className={styles.btnOutline}>
                Ver todas <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Programa</th>
                  <th>Carrera</th>
                  <th style={{ textAlign: "center" }}>Estado</th>
                  <th style={{ textAlign: "center" }}>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {ultimasInscripciones.map((insc, idx) => {
                  const estiloEstado = getEstadoStyle(insc.estado);
                  return (
                    <tr key={idx}>
                      <td style={{ fontWeight: 600, color: "#374151" }}>{insc.nombreCompleto}</td>
                      <td style={{ color: "#6b7280", fontSize: "0.85rem" }}>{insc.email}</td>
                      <td>
                        <span className={styles.programTag}>{insc.programa || "General"}</span>
                      </td>
                      <td style={{ color: "#374151" }}>{insc.carrera || "N/A"}</td>
                      <td style={{ textAlign: "center" }}>
                        <span
                          className={styles.badge}
                          style={{
                            background: estiloEstado.bg,
                            color: estiloEstado.text,
                            borderColor: estiloEstado.border
                          }}
                        >
                          {insc.estado || "Pendiente"}
                        </span>
                      </td>
                      <td style={{ textAlign: "center", color: "#6b7280", fontSize: "0.85rem" }}>
                        {new Date(insc.fechaRegistro).toLocaleDateString('es-MX')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Estado vacío */}
      {stats.inscripcionesTotal === 0 && (
        <div className={styles.emptyState}>
          <i className="fas fa-chart-line"></i>
          <h3>Sin datos disponibles</h3>
          <p>Las estadísticas aparecerán aquí cuando haya inscripciones en el sistema.</p>
        </div>
      )}
    </div>
  );
}