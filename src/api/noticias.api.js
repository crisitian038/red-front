import api from "./api";
import publicApi from "./publicApi";

// ================= HELPER =================
/**
 * Convertir ruta de imagen local a URL del backend
 */
const fixImageUrl = (noticia) => {
  if (noticia && noticia.imagen && noticia.imagen.startsWith("/uploads/")) {
    return {
      ...noticia,
      imagen: `http://localhost:8080${noticia.imagen}`
    };
  }
  return noticia;
};

/**
 * Convertir URLs en lista de noticias
 */
const fixImageUrls = (noticias) => {
  if (Array.isArray(noticias)) {
    return noticias.map(fixImageUrl);
  }
  return fixImageUrl(noticias);
};

// ================= ADMIN =================

// ✅ Crear noticia (archivo o URL)
export const crearNoticia = async (datos) => {
  const tieneArchivo = datos.imagenFile instanceof File;

  if (tieneArchivo) {
    const formData = new FormData();

    formData.append("titulo", datos.titulo);
    formData.append("descripcionCorta", datos.descripcionCorta ?? "");
    formData.append("introduccion", datos.introduccion ?? "");
    formData.append("contenido", datos.contenido ?? "");
    formData.append("publicada", datos.publicada ?? true);

    formData.append("imagenFile", datos.imagenFile);

    if (datos.imagenUrl && datos.imagenUrl.trim()) {
      formData.append("imagenUrl", datos.imagenUrl);
    }

    console.log("📤 Enviando FormData con archivo:", datos.imagenFile.name);

    const res = await api.post("/api/noticias", formData);

    console.log("✅ Respuesta del servidor:", res.data);
    return fixImageUrl(res.data);
  }

  // ✅ Sin archivo → JSON
  console.log("📤 Enviando JSON sin archivo");
  const res = await api.post("/api/noticias", {
    titulo: datos.titulo,
    descripcionCorta: datos.descripcionCorta ?? "",
    introduccion: datos.introduccion ?? "",
    contenido: datos.contenido ?? "",
    imagenUrl: datos.imagenUrl ?? "",
    publicada: datos.publicada ?? true
  });

  console.log("✅ Respuesta del servidor:", res.data);
  return fixImageUrl(res.data);
};


// ✅ Actualizar noticia (archivo o URL)
export const actualizarNoticia = async (id, datos) => {
  const tieneArchivo = datos.imagenFile instanceof File;

  if (tieneArchivo) {
    const formData = new FormData();

    formData.append("titulo", datos.titulo);
    formData.append("descripcionCorta", datos.descripcionCorta ?? "");
    formData.append("introduccion", datos.introduccion ?? "");
    formData.append("contenido", datos.contenido ?? "");
    formData.append("publicada", datos.publicada ?? true);

    formData.append("imagenFile", datos.imagenFile);

    if (datos.imagenUrl && datos.imagenUrl.trim()) {
      formData.append("imagenUrl", datos.imagenUrl);
    }

    console.log("📤 Actualizando con archivo:", datos.imagenFile.name);

    const res = await api.put(`/api/noticias/${id}`, formData);

    console.log("✅ Respuesta del servidor:", res.data);
    return fixImageUrl(res.data);
  }

  // ✅ Sin archivo → JSON
  console.log("📤 Actualizando sin archivo");
  const res = await api.put(`/api/noticias/${id}`, {
    titulo: datos.titulo,
    descripcionCorta: datos.descripcionCorta ?? "",
    introduccion: datos.introduccion ?? "",
    contenido: datos.contenido ?? "",
    imagenUrl: datos.imagenUrl ?? "",
    publicada: datos.publicada ?? true
  });

  console.log("✅ Respuesta del servidor:", res.data);
  return fixImageUrl(res.data);
};


// ================= CRUD ADMIN =================

export const getNoticias = async () => {
  const res = await api.get("/api/noticias");
  return fixImageUrls(res.data);
};

export const eliminarNoticia = async (id) => {
  await api.delete(`/api/noticias/${id}`);
};


// ================= PUBLICO =================

export const getNoticiasPublicadas = async () => {
  const res = await publicApi.get("/api/noticias/publicadas");
  return fixImageUrls(res.data);
};

export const getNoticiaById = async (id) => {
  const res = await publicApi.get(`/api/noticias/${id}`);
  return fixImageUrl(res.data);
};