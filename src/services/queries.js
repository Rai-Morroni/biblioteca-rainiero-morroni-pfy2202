import { gql } from '@apollo/client';

/**
 * Consulta GraphQL para obtener todos los usuarios y sus libros actualmente en préstamo.
 */
export const OBTENER_USUARIOS_CON_PRESTAMOS = gql`
  query ObtenerUsuariosConPrestamos {
    usuarios {
      id
      nombre
      correo
      prestamos {
        libroId
        titulo
        autor
        isbn
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`;

/**
 * Consulta GraphQL para obtener el detalle completo de un libro y sus prestatarios actuales.
 */
export const OBTENER_DETALLE_LIBRO = gql`
  query ObtenerDetalleLibro($libroId: ID!) {
    detalleLibro(libroId: $libroId) {
      id
      titulo
      autor
      isbn
      genero
      anio
      colorPortada
      copiasDisponibles
      copiasPrestadas
      prestatarios {
        usuarioId
        nombre
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`;