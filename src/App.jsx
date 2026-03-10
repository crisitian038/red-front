import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PrivateRoute from "./routes/PrivateRoute";
import ScrollToTop from "./components/ScrollToTopScrollToTop";
import Home from "./pages/Home/home";
import Login from "./pages/Login/login";
import AdminLayout from "./pages/admin/AdminLayout";
import Nosotros from "./pages/Nosotros/Nosotros";
import OfertaEducativa from "./pages/OfertaEducativa/OfertaEducativa";
import Contacto from "./pages/Contacto/Contacto";
import Sucursales from "./pages/Sucursales/Sucursales"
import Ruta286 from "./pages/Ruta286/Ruta286";
import Noticias from "./pages/Noticias/Noticias";
import ErrorPage from "./pages/Error/ErrorPage";
import OfflinePage from "./pages/Error/OfflinePage";
import NetworkStatus from "./components/NetworkStatus";
import NoticiaDetalle from "./pages/Noticias/NoticiaDetalle";

// NetworkListener es un placeholder - NetworkStatus maneja todo
function NetworkListener() {
  return null;
}

import BachilleratoPage from "./pages/OfertaEducativa/programas/BachilleratoPage";
import Bachillerato286Page from "./pages/OfertaEducativa/programas/Bachillerato286Page" 
import InglesPage from "./pages/OfertaEducativa/programas/InglesPage";
import CarrerasEjecutivasPage from "./pages/OfertaEducativa/programas/CarrerasEjecutivasPage";
import TitulacionExperienciaPage from "./pages/OfertaEducativa/programas/TitulacionExperienciaPage";

/*
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};*/

export default function App() {
  return (
    <BrowserRouter>
      <NetworkListener />
      <NetworkStatus />
      <ScrollToTop />
      
      <Routes>

        {/* PUBLICO */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/oferta-educativa" element={<OfertaEducativa />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/sucursales" element={<Sucursales />} />
        <Route path="/ruta286" element={<Ruta286 />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/noticias/:id" element={<NoticiaDetalle />} />

  <Route path="/bachillerato" element={<BachilleratoPage />} />
  <Route path="/bachillerato-286" element={<Bachillerato286Page />} />
  <Route path="/ingles" element={<InglesPage />} />
  <Route path="/carreras-ejecutivas" element={<CarrerasEjecutivasPage />} />
  <Route path="/titulacion-experiencia" element={<TitulacionExperienciaPage />} />

        {/* ADMIN - Accesible para cualquier usuario autenticado */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        />

        {/* ERROR PAGES */}
        <Route path="/offline" element={<OfflinePage />} />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<ErrorPage />} />

      </Routes>
    </BrowserRouter>
  );
}
