# 🎓 Red Educativa - Frontend

> **Aplicación frontend moderna para la plataforma de educación Red Educativa**

![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple?logo=vite)
![Status](https://img.shields.io/badge/Status-✅%20Funcional-green)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

---

## 📋 Sobre el Proyecto

Red Educativa es una plataforma completa de gestión educativa desarrollada con:

- **Frontend:** React + Vite (este proyecto)
- **Backend:** Spring Boot Java
- **Autenticación:** JWT (JSON Web Tokens)
- **Gestión de Estado:** React Context API

### Funcionalidades Principales

✅ **Autenticación segura** con JWT
✅ **Panel de administración** para gestionar carreras, usuarios, contactos
✅ **Página pública** con información sobre carreras
✅ **Gestión de inscripciones**
✅ **Exportación de datos** (Excel, PDF)
✅ **Diseño responsive** y moderno

---

## 🚀 Quick Start

### Requisitos Previos

```bash
Node.js >= 16
npm >= 8
Backend en http://localhost:8081 (ejecutándose)
```

### Instalación

```bash
# 1. Clonar o descargar el proyecto
cd red-mx

# 2. Instalar dependencias
npm install

# 3. Ejecutar en desarrollo
npm run dev

# Acceder en: http://localhost:5173
```

### Build para Producción

```bash
npm run build
npm run preview
```

---

## 📚 Documentación

Este proyecto incluye documentación completa:

| Documento | Descripción | Público |
|-----------|-------------|---------|
| **[SETUP.md](SETUP.md)** | 🔰 Guía de instalación | Sí |
| **[INDICE_DOCUMENTACION.md](INDICE_DOCUMENTACION.md)** | 📍 Índice de todos los docs | Sí |
| **[GUIA_ARQUITECTURA.md](GUIA_ARQUITECTURA.md)** | 🏗️ Referencia técnica | Sí |
| **[RESUMEN_EJECTUIVO.md](RESUMEN_EJECTUIVO.md)** | 📊 Resumen de cambios | Sí |
| **[CHECKLIST_CORRECCIONES.md](CHECKLIST_CORRECCIONES.md)** | ✅ Verificación | Sí |
| **[CORRECCIONES_REALIZADAS.md](CORRECCIONES_REALIZADAS.md)** | 🔧 Cambios técnicos | Sí |
| **[RESUMEN_TECNICO.md](RESUMEN_TECNICO.md)** | 💻 Detalles para devs | Sí |

**👉 [Empieza por SETUP.md](SETUP.md)**

---

## 🏗️ Estructura del Proyecto

```
red-mx/
├── src/
│   ├── api/              # Configuración HTTP y servicios
│   │   ├── api.js        # Cliente axios principal ⭐
│   │   ├── apiUtils.js   # Funciones helper
│   │   └── *.service.js  # Servicios por módulo
│   │
│   ├── Auth/             # Autenticación
│   │   ├── AuthContext.jsx  # Contexto y provider ⭐
│   │   └── useAuth.jsx      # Hook personalizado
│   │
│   ├── pages/            # Páginas de la app
│   │   ├── Login/
│   │   ├── Home/
│   │   ├── admin/
│   │   └── Error/        # Página de errores ⭐
│   │
│   ├── components/       # Componentes reutilizables
│   ├── utils/            # Utilidades
│   ├── config/           # Configuración
│   ├── App.jsx           # Rutas principales
│   └── Main.jsx          # Punto de entrada
│
├── public/               # Archivos estáticos
├── package.json          # Dependencias
├── vite.config.js        # Configuración de Vite
└── SETUP.md             # Instrucciones aquí ⭐
```

---

## 🔒 Autenticación

El proyecto usa **JWT (JSON Web Tokens)** para autenticación:

```javascript
// Login automático
const { login } = useAuth();
await login(email, password);

// Token se guarda en localStorage
// Se agrega automáticamente a requests

// Logout limpio
const { logout } = useAuth();
logout();
```

Ver [GUIA_ARQUITECTURA.md - Autenticación](GUIA_ARQUITECTURA.md#-flujo-de-autenticación) para más detalles.

---

## 🌐 API Integration

Todas las llamadas API van a través de `src/api/api.js`:

```javascript
// ✅ FORMA RECOMENDADA
import { apiGet } from '@/api/apiUtils';
const result = await apiGet('/usuarios');
if (!result.success) console.error(result.message);

// Endpoints disponibles:
// GET  /carreras            - Listar carreras
// POST /auth/login          - Iniciar sesión
// GET  /usuarios            - Listar usuarios (admin)
// POST /inscripciones       - Crear inscripción
// etc...
```

Ver [GUIA_ARQUITECTURA.md - API](GUIA_ARQUITECTURA.md#-cómo-hacer-llamadas-api) para ejemplos completos.

---

## 🧪 Testing

```bash
# Verificar que todo funcione
bash verificar-correcciones.sh

# O prueba manual:
# 1. npm run dev
# 2. Navega a http://localhost:5173
# 3. Intenta login
# 4. Navega a /pagina-inexistente
# 5. Verás página de error personalizada
```

---

## 📋 Scripts Disponibles

```bash
npm run dev       # Desarrollo con hot reload
npm run build     # Build para producción
npm run lint      # Verificar linting
npm run preview   # Preview del build
```

---

## ⚙️ Configuración

### Variables de Entorno

Crear archivo `.env.local`:

```bash
VITE_API_URL=http://localhost:8081
VITE_ENV=development
```

### Archivo más Importante

**`src/api/api.js`** - Cliente HTTP configurado con:
- ✅ Interceptor de autenticación (agrega token JWT)
- ✅ Interceptor de errores (manejo global)
- ✅ Redirección automática si token expira
- ✅ Detección de errores de conexión

---

## 🐛 Troubleshooting

### "Aplicación en blanco"
→ Abre DevTools (F12) y ve a Console, busca errores rojos

### "Network Error"
→ Backend no está corriendo. Verifica que esté en `http://localhost:8081`

### "Token not found"
→ Necesitas hacer login primero. Ve a `/login`

### "401 Unauthorized"
→ Token expirado. Haz logout y login nuevamente

**Más soluciones:** [SETUP.md - Troubleshooting](SETUP.md#-troubleshooting)

---

## 🎨 Características Recientes

### ✨ Nuevo - Página de Errores Personalizada
Cuando ocurre un error (404, 500, conexión), ahora ves:
- ✅ Mensaje claro del problema
- ✅ Botones de acción (Reintentar, Inicio)
- ✅ Información técnica en desarrollo

### ✨ Nuevo - Utilidades de API
Funciones helper para llamadas seguras:
```javascript
const result = await apiGet("/data");
const result = await apiPost("/data", {...});
const result = await apiPut("/data", {...});
const result = await apiDelete("/data");
```

### ✨ Nuevo - Validaciones Centralizadas
```javascript
import { validateEmail, validatePassword } from '@/utils/validation';

if (!validateEmail(email)) setError("Email inválido");
```

---

## 📊 Últimas Revisiones

**Fecha:** 20 de Enero, 2026
**Versión:** 1.0.0 (Revisada y Corregida)
**Status:** ✅ Listo para Producción

### Cambios Principales
- ✅ Arreglado SyntaxError: `activarUsuario` duplicado
- ✅ Consolidada configuración de API
- ✅ Mejorado manejo de errores
- ✅ Creada página de error personalizada
- ✅ Documentación completa

**[Ver detalles completos](RESUMEN_EJECTUIVO.md)**

---

## 👥 Contribuir

Si encuentras bugs o tienes mejoras:

1. Lee la documentación en [GUIA_ARQUITECTURA.md](GUIA_ARQUITECTURA.md)
2. Sigue las mejores prácticas ahí listadas
3. Prueba en desarrollo antes de hacer commit
4. Documenta tus cambios

---

## 📞 Soporte

**Necesitas ayuda?**

1. 📚 Lee [SETUP.md](SETUP.md) - Responde 90% de preguntas
2. 🏗️ Consulta [GUIA_ARQUITECTURA.md](GUIA_ARQUITECTURA.md) - Para temas técnicos
3. ✅ Revisa [CHECKLIST_CORRECCIONES.md](CHECKLIST_CORRECCIONES.md) - Para verificaciones
4. 💻 Abre DevTools (F12) - Para ver errores en tiempo real

---

## 📝 Licencia

Proyecto privado de Red Educativa

---

## 🙏 Créditos

Desarrollado por el equipo de Red Educativa
Revisión y mejoras: 20/01/2026

---

## 🚀 Próximos Pasos

1. [Instala el proyecto](SETUP.md)
2. [Lee la guía de arquitectura](GUIA_ARQUITECTURA.md)
3. [Comienza a desarrollar!](GUIA_ARQUITECTURA.md#-checklist-para-nuevas-funciones)

---

**¡Listo para empezar?** 👉 [Ve a SETUP.md](SETUP.md)

