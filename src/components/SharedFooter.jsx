import "../assets/styles/footer.css";

export default function SharedFooter() {
  return (
    <footer className="shared-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* INFO */}
          <div className="footer-section">
            <h3 style={{ color: '#FFFFFF', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
              Red Educativa México
            </h3>
            <p 
              className="footer-description"
              style={{
                color: '#F0F0F0',
                textShadow: '0 1px 3px rgba(0,0,0,0.7)',
                fontWeight: '400',
                lineHeight: '1.6'
              }}
            >
              Plataforma integral de evaluación, acreditación y homologación de
              programas educativos a nivel superior.
            </p>
          </div>

          {/* ENLACES */}
          <div className="footer-section">
            <h3 style={{ color: '#FFFFFF', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
              Enlaces Rápidos
            </h3>
            <ul className="footer-links">
              {[
                { label: "Inicio", href: "/" },
                { label: "Nosotros", href: "/nosotros" },
                { label: "Oferta Educativa", href: "/oferta-educativa" },
                { label: "Sucursales", href: "/sucursales" },
                { label: "Noticias", href: "/noticias" },
                { label: "Ruta 286", href: "/ruta286" },
                { label: "Contacto", href: "/contacto" },
              ].map((item) => (
                <li key={item.href}>
                  <a 
                    href={item.href} 
                    className="footer-link"
                    style={{
                      color: '#F0F0F0',
                      textShadow: '0 1px 2px rgba(0,0,0,0.7)'
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACTO */}
          <div className="footer-section">
            <h3 style={{ color: '#FFFFFF', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
              Contacto
            </h3>
            <div className="contact-info">
              <p style={{ color: '#FFFFFF', textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
                <a 
                  href="tel:8000440189" 
                  className="footer-link"
                  style={{ color: '#FFFFFF' }}
                >
                  <i className="fas fa-phone"></i> 800 0440 189
                </a>
              </p>
              <p style={{ color: '#FFFFFF', textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
                <a
                  href="mailto:admin@rededucativamexico.org"
                  className="footer-link"
                  style={{ color: '#FFFFFF' }}
                >
                  <i className="fas fa-envelope"></i> admin@rededucativamexico.org
                </a>
              </p>
              <p style={{ color: '#FFFFFF', textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
                <a
                  href="https://www.google.com/maps?ll=18.956361,-99.236709&z=10&t=m&hl=es-419&gl=US&mapclient=embed&q=Av.+Domingo+Diez+1520+Lomas+de+la+Selva+62270+Cuernavaca,+Mor."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  style={{ color: '#FFFFFF' }}
                >
                  <i className="fas fa-map-marker"></i> Morelos
                </a>
              </p>
            </div>

            {/* REDES SOCIALES */}
            <div className="social-icons">
              <a
                href="https://web.facebook.com/RedEduMex/?locale=hi_IN&_rdc=1&_rdr#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="social-icon"
              >
                <i className="fab fa-facebook-f"></i>
              </a>

              <a
                href="https://www.instagram.com/rededucativamexico/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <i className="fab fa-instagram"></i>
              </a>

              <a
                href="https://www.tiktok.com/@rededucativamex"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="social-icon"
              >
                <i className="fab fa-tiktok"></i>
              </a>

              <a
                href="https://x.com/RPre4t"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="social-icon"
              >
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p style={{ color: '#F0F0F0', textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
            © 2026 Red Educativa México. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}