import api from "./axios";

/**
 * Extrae datos de una respuesta que puede ser:
 * - Array directo: [...]
 * - Objeto Page (paginado): {content: [...], page: 0, size: 10, totalElements: 5}
 * - Objeto simple: {data: [...]}
 */
const extractData = (response) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  if (response.content && Array.isArray(response.content)) {
    return response.content;
  }
  if (response.data && Array.isArray(response.data)) {
    return response.data;
  }
  if (typeof response === 'object' && !Array.isArray(response)) {
    const values = Object.values(response).filter(v => Array.isArray(v));
    if (values.length > 0) return values[0];
  }
  return [];
};

export const getDashboardStats = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No hay token de autenticación. Por favor, inicia sesión.");
    }

    // Obtener datos de TODOS los programas en paralelo
    const [
      usuariosRes,
      inscripcionesRes,
      inglesRes,
      titulacionRes,
      carrerasEjecutivasRes,
      bachillerato286Res,
      noticiasRes,
      contactosRes,
      bachilleratosRes
    ] = await Promise.all([
      api.get("/usuarios").catch(() => ({ data: [] })),
      api.get("/inscripciones?page=0&size=10000").catch(() => ({ data: [] })),
      api.get("/ingles-inscripciones").catch(() => ({ data: [] })),
      api.get("/inscripciones?page=0&size=10000").catch(() => ({ data: [] })),
      api.get("/carreras-ejecutivas-inscripciones").catch(() => ({ data: [] })),
      api.get("/bachillerato-286-inscripciones").catch(() => ({ data: [] })),
      api.get("/api/noticias").catch(() => ({ data: [] })),
      api.get("/contactos").catch(() => ({ data: [] })),
      api.get("/api/bachillerato").catch(() => ({ data: [] }))
    ]);

    const usuariosArray = extractData(usuariosRes.data);
    const inscripcionesArray = extractData(inscripcionesRes.data);
    const inglesArray = extractData(inglesRes.data);
    const titulacionArray = extractData(titulacionRes.data);
    const carrerasEjecutivasArray = extractData(carrerasEjecutivasRes.data);
    const bachillerato286Array = extractData(bachillerato286Res.data);
    const noticiasArray = extractData(noticiasRes.data);
    const contactosArray = extractData(contactosRes.data);
    const bachilleratosArray = extractData(bachilleratosRes.data);

    // Combinar todas inscripciones con programa type
    const todasLasInscripciones = [
      ...inglesArray.map(i => ({ ...i, programa: 'Inglés' })),
      ...titulacionArray.map(i => ({ ...i, programa: 'Titulación' })),
      ...carrerasEjecutivasArray.map(i => ({ ...i, programa: 'Carreras Ejecutivas' })),
      ...bachillerato286Array.map(i => ({ ...i, programa: 'Bachillerato 286' })),
      ...inscripcionesArray.map(i => ({ ...i, programa: i.programaTipo || 'General' }))
    ];

    return {
      usuarios: usuariosArray.length,
      inscripcionesTotal: todasLasInscripciones.length,
      inscripciones: todasLasInscripciones,
      programas: {
        ingles: inglesArray.length,
        titulacion: titulacionArray.length,
        carrerasEjecutivas: carrerasEjecutivasArray.length,
        bachillerato286: bachillerato286Array.length,
        general: inscripcionesArray.length
      },
      noticias: noticiasArray.length,
      contactos: contactosArray.length,
      bachilleratos: bachilleratosArray
    };
  } catch (error) {
    throw new Error(`No se pudieron cargar los datos: ${error.message}`);
  }
};