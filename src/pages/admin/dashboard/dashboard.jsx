import { useEffect, useState } from "react";
import { getDashboardStats } from "../../../api/dashboard.service.js";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    usuarios: 0,
    inscripciones: [],
    noticias: 0,
    contactos: 0,
    bachilleratos: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000); // Recargar cada 30 segundos
    return () => clearInterval(interval);
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error("Error al cargar datos:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Calcular estadísticas
  const estadisticas = {
    usuariosTotal: stats.usuarios,
    inscripcionesTotal: stats.inscripciones.length,
    noticiasTotal: stats.noticias,
    contactosTotal: stats.contactos,
    inscripcionesAprobadas: stats.inscripciones.filter(
      (i) => i.estado?.toLowerCase() === "inscrito"
    ).length,
    inscripcionesPendientes: stats.inscripciones.filter(
      (i) => i.estado?.toLowerCase() === "en_proceso"
    ).length,
  };

  // Top 5 carreras más solicitadas
  const topCarreras = stats.inscripciones
    .reduce((acc, insc) => {
      const carrera = insc.carrera || "Sin especificar";
      const existing = acc.find((c) => c.nombre === carrera);
      if (existing) {
        existing.cantidad++;
      } else {
        acc.push({ nombre: carrera, cantidad: 1 });
      }
      return acc;
    }, [])
    .sort((a, b) => b.cantidad - a.cantidad)
    .slice(0, 5);

  // Estado de inscripciones
  const estadoInscripciones = [
    {
      nombre: "Inscritos",
      valor: estadisticas.inscripcionesAprobadas,
      color: "#10b981",
    },
    {
      nombre: "En Proceso",
      valor: estadisticas.inscripcionesPendientes,
      color: "#f59e0b",
    },
  ];

  // Últimas inscripciones
  const ultimasInscripciones = stats.inscripciones.slice(0, 5);

  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <i
          className="fas fa-spinner fa-spin"
          style={{ fontSize: "3rem", color: "#D4AF37" }}
        ></i>
        <p style={{ marginTop: "20px", fontSize: "1.1rem", color: "#6b7280" }}>
          Cargando dashboard...
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", padding: "20px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 style={{ margin: "0 0 10px 0", color: "#5A0C28", fontSize: "2rem" }}>
            📊 Dashboard General
          </h1>
          <p style={{ margin: 0, color: "#6b7280" }}>
            Bienvenido al panel de administración de Red Educativa México
          </p>
        </div>
        <button
          onClick={load}
          style={{
            background: "#D4AF37",
            color: "#5A0C28",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "1rem",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#e5c158")}
          onMouseLeave={(e) => (e.target.style.background = "#D4AF37")}
        >
          <i className="fas fa-sync-alt"></i> Actualizar
        </button>
      </div>

      {error && (
        <div
          style={{
            background: "#fee2e2",
            border: "1px solid #fca5a5",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "20px",
            color: "#b91c1c",
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* KPIs - Tarjetas Principales */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Total Usuarios */}
        <div
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <p style={{ margin: "0 0 10px 0", fontSize: "0.9rem", color: "#ffff" }}>
                Usuarios Registrados
              </p>
              <h2 style={{ margin: 0, fontSize: "2.5rem", fontWeight: 700 }}>
                {estadisticas.usuariosTotal}
              </h2>
            </div>
            <i
              className="fas fa-users"
              style={{ fontSize: "2.5rem"}}
            ></i>
          </div>
        </div>

        {/* Total Inscripciones */}
        <div
          style={{
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            color: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <p style={{ margin: "0 0 10px 0", fontSize: "0.9rem", color: "#ffff" }}>
                Total Inscripciones
              </p>
              <h2 style={{ margin: 0, fontSize: "2.5rem", fontWeight: 700 }}>
                {estadisticas.inscripcionesTotal}
              </h2>
              <small style={{ marginTop: "8px", opacity: 0.8 }}>
                ✅ {estadisticas.inscripcionesAprobadas} aprobadas
              </small>
            </div>
            <i
              className="fas fa-file-alt"
              style={{ fontSize: "2.5rem"}}
            ></i>
          </div>
        </div>

        {/* En Proceso */}
        <div
          style={{
            background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
            color: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <p style={{ margin: "0 0 10px 0", fontSize: "0.9rem", color: "#ffff" }}>
                En Proceso
              </p>
              <h2 style={{ margin: 0, fontSize: "2.5rem", fontWeight: 700 }}>
                {estadisticas.inscripcionesPendientes}
              </h2>
            </div>
            <i
              className="fas fa-hourglass-half"
              style={{ fontSize: "2.5rem"}}
            ></i>
          </div>
        </div>

        {/* Contactos */}
        <div
          style={{
            background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            color: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <p style={{ margin: "0 0 10px 0", fontSize: "0.9rem", color: "#ffff" }}>
                Contactos
              </p>
              <h2 style={{ margin: 0, fontSize: "2.5rem", fontWeight: 700 }}>
                {estadisticas.contactosTotal}
              </h2>
            </div>
            <i
              className="fas fa-envelope"
              style={{ fontSize: "2.5rem" }}
            ></i>
          </div>
        </div>
      </div>

      {/* Gráficos y Listas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Top Carreras */}
        {topCarreras.length > 0 && (
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              border: "1px solid #e5e7eb",
            }}
          >
            <h3 style={{ margin: "0 0 20px 0", color: "#5A0C28", fontSize: "1.2rem" }}>
              🎓 Top 3 Carreras Más Solicitadas
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCarreras}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="nombre" stroke="#6b7280" angle={-45} textAnchor="end" height={100} />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="cantidad" fill="#D4AF37" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Estado de Inscripciones */}
        {estadoInscripciones.some((e) => e.valor > 0) && (
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              border: "1px solid #e5e7eb",
            }}
          >
            <h3 style={{ margin: "0 0 20px 0", color: "#5A0C28", fontSize: "1.2rem" }}>
              📊 Estado de Inscripciones
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={estadoInscripciones}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ nombre, valor }) => `${nombre}: ${valor}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="valor"
                >
                  {estadoInscripciones.map((entry, index) => (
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
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
            border: "1px solid #e5e7eb",
          }}
        >
          <h3 style={{ margin: "0 0 20px 0", color: "#5A0C28", fontSize: "1.2rem" }}>
            📋 Últimas 5 Inscripciones
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #D4AF37" }}>
                  <th style={{ padding: "12px", textAlign: "left", color: "#5A0C28", fontWeight: 600 }}>
                    Nombre
                  </th>
                  <th style={{ padding: "12px", textAlign: "left", color: "#5A0C28", fontWeight: 600 }}>
                    Email
                  </th>
                  <th style={{ padding: "12px", textAlign: "left", color: "#5A0C28", fontWeight: 600 }}>
                    Carrera
                  </th>
                  <th
                    style={{
                      padding: "12px",
                      textAlign: "center",
                      color: "#5A0C28",
                      fontWeight: 600,
                    }}
                  >
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody>
                {ultimasInscripciones.map((insc, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: "1px solid #e5e7eb",
                      background: idx % 2 === 0 ? "#f9fafb" : "white",
                    }}
                  >
                    <td style={{ padding: "12px", color: "#374151" }}>
                      {insc.nombreCompleto}
                    </td>
                    <td style={{ padding: "12px", color: "#374151" }}>
                      {insc.email}
                    </td>
                    <td style={{ padding: "12px", color: "#374151" }}>
                      {insc.carrera || "N/A"}
                    </td>
                    <td
                      style={{ padding: "12px", textAlign: "center" }}
                    >
                      <span
                        style={{
                          background:
                            insc.estado?.toLowerCase() === "inscrito"
                              ? "#dcfce7"
                              : "#fef3c7",
                          color:
                            insc.estado?.toLowerCase() === "inscrito"
                              ? "#166534"
                              : "#92400e",
                          padding: "6px 12px",
                          borderRadius: "20px",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                        }}
                      >
                        {insc.estado || "Pendiente"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Estado Vacío */}
      {estadisticas.inscripcionesTotal === 0 && (
        <div
          style={{
            background: "white",
            padding: "60px",
            borderRadius: "12px",
            textAlign: "center",
            color: "#6b7280",
          }}
        >
          <i
            className="fas fa-inbox"
            style={{ fontSize: "3rem", marginBottom: "20px", opacity: 0.5 }}
          ></i>
          <p style={{ fontSize: "1.1rem" }}>
            No hay datos aún. Las inscripciones aparecerán aquí.
          </p>
        </div>
      )}
    </div>
  );
}