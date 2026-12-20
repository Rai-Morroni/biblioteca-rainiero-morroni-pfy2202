/**
 * Constante que define el límite máximo de libros a mostrar por género literario,
 * según las reglas de negocio de la biblioteca "Lecturas para Todos".
 */
export const MAXIMO_LIBROS_POR_GENERO = 10;

/**
 * Devuelve las clases de color de Tailwind para el badge de disponibilidad de copias.
 * @param {number} disponibles - Cantidad de copias disponibles para préstamo.
 * @returns {string} Clases CSS de Tailwind.
 */
export function obtenerEstiloDisponibilidad(disponibles) {
  if (disponibles === 0) {
    return 'bg-rose-100 text-rose-800 border-rose-200';
  }
  if (disponibles <= 2) {
    return 'bg-amber-100 text-amber-800 border-amber-200';
  }
  return 'bg-emerald-100 text-emerald-800 border-emerald-200';
}