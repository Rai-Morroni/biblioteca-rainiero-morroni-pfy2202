import { http, HttpResponse, graphql } from 'msw';
import { librosIniciales, usuariosIniciales } from './data';
import { MAXIMO_LIBROS_POR_GENERO } from '../utils/formatoBiblioteca';

/**
 * Handlers de Mock Service Worker (MSW) que simulan el backend completo:
 * - API REST: consulta de catálogo de libros con filtro por género (máximo 10 por género).
 * - API GraphQL: consulta de usuarios con sus préstamos y detalle extendido por libro.
 */
export const handlers = [
  // REST: Listar libros con soporte opcional de filtro por género (máximo 10 por género)
  http.get('*/api/libros', ({ request }) => {
    const url = new URL(request.url);
    const genero = url.searchParams.get('genero');

    if (genero && genero !== 'Todos') {
      const filtrados = librosIniciales
        .filter((libro) => libro.genero === genero)
        .slice(0, MAXIMO_LIBROS_POR_GENERO);
      return HttpResponse.json(filtrados);
    }

    return HttpResponse.json(librosIniciales);
  }),

  // REST: Obtener un libro específico por ID
  http.get('*/api/libros/:id', ({ params }) => {
    const libro = librosIniciales.find((item) => item.id === params.id);
    if (!libro) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json(libro);
  }),

  // GraphQL: Obtener listado de usuarios y sus libros en préstamo
  graphql.query('ObtenerUsuariosConPrestamos', () => {
    return HttpResponse.json({
      data: {
        usuarios: usuariosIniciales,
      },
    });
  }),

  // GraphQL: Obtener detalle de un libro y los usuarios que tienen copias prestadas
  graphql.query('ObtenerDetalleLibro', ({ variables }) => {
    const libro = librosIniciales.find((item) => item.id === variables.libroId);
    if (!libro) {
      return HttpResponse.json({
        errors: [{ message: 'No se encontró el libro solicitado.' }],
      });
    }
    return HttpResponse.json({
      data: {
        detalleLibro: libro,
      },
    });
  }),
];