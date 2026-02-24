import api from "./axios";

/**
 * Extrae datos de una respuesta que puede ser:
 * - Array directo: [...]
 * - Objeto Page (paginado): {content: [...], page: 0, size: 10, totalElements: 5}
 * - Objeto simple: {data: [...]}
 */
const extractData = (response) => {
  if (!response) return [];
  
  // Si ya es un array
  if (Array.isArray(response)) return response;
  
  // Si es una respuesta paginada (Page)
  if (response.content && Array.isArray(response.content)) {
    console.log("📄 Respuesta paginada detectada - Elementos:", response.totalElements);
    return response.content;
  }
  
  // Si tiene propiedad 'data'
  if (response.data && Array.isArray(response.data)) {
    return response.data;
  }
  
  // Si es un objeto con propiedades podría ser una lista
  if (typeof response === 'object' && !Array.isArray(response)) {
    const values = Object.values(response).filter(v => Array.isArray(v));
    if (values.length > 0) return values[0];
  }
  
  return [];
};

export const getDashboardStats = async () => {
  try {
    console.log("===== INICIANDO CARGA DE DASHBOARD =====");
    console.log("📌 Token en localStorage:", localStorage.getItem("token")?.substring(0, 50) + "...");
    
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("⚠️ NO HAY TOKEN EN LOCALSTORAGE");
      throw new Error("No hay token de autenticación. Por favor, inicia sesión.");
    }

    // Realizar todas las peticiones en paralelo
    const [usuariosRes, inscripcionesRes, noticiasRes, contactosRes, bachilleratosRes] = await Promise.all([
      api.get("/usuarios").catch(err => {
        console.warn("❌ Error en GET /usuarios:", err.status, err.message);
        return { data: [] };
      }),
      api.get("/inscripciones?page=0&size=10000").catch(err => {
        console.warn("❌ Error en GET /inscripciones?page=0&size=10000:", err.status, err.message);
        return { data: [] };
      }),
      api.get("/api/noticias").catch(err => {
        console.warn("❌ Error en GET /api/noticias:", err.status, err.message);
        return { data: [] };
      }),
      api.get("/contactos").catch(err => {
        console.warn("❌ Error en GET /contactos:", err.status, err.message);
        return { data: [] };
      }),
      api.get("/api/bachillerato").catch(err => {
        console.warn("❌ Error en GET /api/bachillerato:", err.status, err.message);
        return { data: [] };
      })
    ]);

    // Extraer datos correctamente
    const usuariosArray = extractData(usuariosRes.data);
    const inscripcionesArray = extractData(inscripcionesRes.data);
    const noticiasArray = extractData(noticiasRes.data);
    const contactosArray = extractData(contactosRes.data);
    const bachilleratosArray = extractData(bachilleratosRes.data);

    console.log("✅ DATOS EXTRAÍDOS:", {
      usuarios: usuariosArray.length,
      inscripciones: inscripcionesArray.length,
      noticias: noticiasArray.length,
      contactos: contactosArray.length,
      bachilleratos: bachilleratosArray.length
    });

    // Validar que tenemos datos
    if (
      usuariosArray.length === 0 &&
      inscripcionesArray.length === 0 &&
      noticiasArray.length === 0 &&
      contactosArray.length === 0
    ) {
      console.warn("⚠️ NO SE RECIBIÓ DATOS DE NINGÚN ENDPOINT");
    }

    return {
      usuarios: usuariosArray.length,
      inscripciones: inscripcionesArray,
      noticias: noticiasArray.length,
      contactos: contactosArray.length,
      bachilleratos: bachilleratosArray
    };
  } catch (error) {
    console.error("❌ ERROR CRÍTICO EN getDashboardStats:", error.message);
    throw new Error(`No se pudieron cargar los datos: ${error.message}`);
  }
};