/**
 * Utilidades centralizadas para llamadas API
 * Proporciona métodos seguros con manejo de errores consistente
 */

import api from "./api";

export const apiGet = async (url, options = {}) => {
  try {
    const res = await api.get(url, options);
    return {
      success: true,
      data: res.data,
    };
  } catch (error) {
    console.error(` Error en GET ${url}:`, error.message);
    return {
      success: false,
      error: error,
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
    };
  }
};

export const apiPost = async (url, data = {}, options = {}) => {
  try {
    const res = await api.post(url, data, options);
    return {
      success: true,
      data: res.data,
    };
  } catch (error) {
    console.error(` Error en POST ${url}:`, error.message);
    return {
      success: false,
      error: error,
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
    };
  }
};

export const apiPut = async (url, data = {}, options = {}) => {
  try {
    const res = await api.put(url, data, options);
    return {
      success: true,
      data: res.data,
    };
  } catch (error) {
    console.error(` Error en PUT ${url}:`, error.message);
    return {
      success: false,
      error: error,
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
    };
  }
};

export const apiDelete = async (url, options = {}) => {
  try {
    const res = await api.delete(url, options);
    return {
      success: true,
      data: res.data,
    };
  } catch (error) {
    console.error(` Error en DELETE ${url}:`, error.message);
    return {
      success: false,
      error: error,
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
    };
  }
};


export const normalizeListResponse = (data) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (data?.content) {
    return data.content;
  }

  if (data?.data) {
    return Array.isArray(data.data) ? data.data : [data.data];
  }

  return [];
};
