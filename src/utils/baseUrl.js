/**
 * Resuelve la URL base según el entorno (Vite en desarrollo/producción o Jest en pruebas).
 */
export const BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : '/';