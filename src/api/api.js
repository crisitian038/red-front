import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// ⬇️ INTERCEPTOR JWT (OBLIGATORIO)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("🔑 Token agregado al header Authorization");
    } else {
      console.warn("⚠️ No hay token en localStorage");
    }

    // ✅ NO forzar Content-Type si es FormData (dejar que axios lo haga automáticamente)
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
      console.log("📤 FormData detectado - Content-Type será automático");
    }

    console.log("📡 Request interceptado:");
    console.log("  Método:", config.method.toUpperCase());
    console.log("  URL:", config.url);
    console.log("  Headers:", config.headers);
    console.log("  Datos:", config.data instanceof FormData ? "FormData" : config.data);

    return config;
  },
  (error) => Promise.reject(error)
);

// ⬇️ INTERCEPTOR DE RESPONSE - MANEJO DE ERRORES
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        console.warn("❌ No autenticado (401)");
        localStorage.clear();
        window.location.href = "/login";
      }

      if (error.response.status === 403) {
        console.warn("❌ Acceso denegado (403)");
      }

      if (error.response.status === 404) {
        console.warn("❌ Recurso no encontrado (404)");
      }

      if (error.response.status === 500) {
        console.warn("❌ Error del servidor (500)");
      }
    } else if (error.request) {
      console.warn(
        "❌ No hay respuesta del servidor - verifica la conexión"
      );
      window.__API_ERROR__ = "No hay conexión con el servidor";
    } else {
      console.warn("❌ Error en la solicitud:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
