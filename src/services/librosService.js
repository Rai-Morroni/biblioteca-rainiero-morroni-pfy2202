import { BASE_URL } from '../utils/baseUrl';

/**
 * Obtiene el listado de libros desde la API REST mock.
 * Si se indica un género, el backend aplica el filtro y el límite máximo de 10 libros.
 * @param {string} [genero] - Género literario a filtrar.
 * @returns {Promise<Array>} Lista de libros.
 */
export async function obtenerLibros(genero = '') {
  const query =
    genero && genero !== 'Todos' ? `?genero=${encodeURIComponent(genero)}` : '';
  const respuesta = await fetch(`${BASE_URL}api/libros${query}`);

  if (!respuesta.ok) {
    throw new Error('No se pudo cargar el catálogo de libros.');
  }
  return respuesta.json();
}

/**
 * Obtiene la información básica de un libro por su identificador vía REST.
 * @param {string} id - Identificador único del libro.
 * @returns {Promise<Object>} Objeto libro.
 */
export async function obtenerLibroPorId(id) {
  const respuesta = await fetch(`${BASE_URL}api/libros/${id}`);
  if (!respuesta.ok) {
    throw new Error('No se encontró el libro solicitado.');
  }
  return respuesta.json();
}