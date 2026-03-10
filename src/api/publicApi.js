import axios from 'axios'

const publicApi = axios.create({
  baseURL: 'http://localhost:8081',
  headers: {
    'Content-Type': 'application/json'
  }
})

/**
 * INTERCEPTOR DE RESPONSE
 * Manejo central de errores
 */
publicApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        console.warn('No autenticado (401)')
      }

      if (error.response.status === 403) {
        console.warn('Acceso denegado (403)')
      }
    }

    return Promise.reject(error)
  }
)

export default publicApi
