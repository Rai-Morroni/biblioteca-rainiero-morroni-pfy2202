import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { crearStore } from '../store/store';
import { DetalleLibro } from '../pages/DetalleLibro';
import { UsuariosPrestamos } from '../pages/UsuariosPrestamos';

jest.mock('@apollo/client/react', () => ({
  useQuery: jest.fn(),
}));

function renderConRuta(componente, rutaInicial, path) {
  const store = crearStore();
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[rutaInicial]}>
        <Routes>
          <Route path={path} element={componente} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('Vistas GraphQL: DetalleLibro y UsuariosPrestamos', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('DetalleLibro muestra metadatos, copias y prestatarios actuales', () => {
    useQuery.mockReturnValue({
      loading: false,
      error: undefined,
      refetch: jest.fn(),
      data: {
        detalleLibro: {
          id: 'lib-1',
          titulo: 'Cien años de soledad',
          autor: 'Gabriel García Márquez',
          isbn: '978-0307474728',
          genero: 'Ficción',
          anio: 1967,
          colorPortada: 'from-[#0d3b5c] to-[#1e5c82]',
          copiasDisponibles: 3,
          copiasPrestadas: 2,
          prestatarios: [
            {
              usuarioId: 'usr-1',
              nombre: 'Camila Rojas',
              fechaPrestamo: '2026-12-01',
              fechaDevolucion: '2026-12-22',
            },
          ],
        },
      },
    });

    renderConRuta(<DetalleLibro />, '/libros/lib-1', '/libros/:id');

    expect(screen.getByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('2026-12-22')).toBeInTheDocument();
  });

  test('DetalleLibro muestra estado vacío cuando no hay copias prestadas', () => {
    useQuery.mockReturnValue({
      loading: false,
      error: undefined,
      refetch: jest.fn(),
      data: {
        detalleLibro: {
          id: 'lib-4',
          titulo: 'Pedro Páramo',
          autor: 'Juan Rulfo',
          isbn: '978-8437604183',
          genero: 'Ficción',
          anio: 1955,
          colorPortada: 'from-[#3b2f2f] to-[#6b4f4f]',
          copiasDisponibles: 4,
          copiasPrestadas: 0,
          prestatarios: [],
        },
      },
    });

    renderConRuta(<DetalleLibro />, '/libros/lib-4', '/libros/:id');
    expect(screen.getByText('Todas las copias están disponibles')).toBeInTheDocument();
  });

  test('DetalleLibro maneja error GraphQL y ejecuta refetch al reintentar', async () => {
    const refetchMock = jest.fn();
    useQuery.mockReturnValue({
      loading: false,
      error: new Error('Libro no encontrado'),
      data: null,
      refetch: refetchMock,
    });
    const user = userEvent.setup();

    renderConRuta(<DetalleLibro />, '/libros/999', '/libros/:id');
    expect(screen.getByText('Libro no disponible')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(refetchMock).toHaveBeenCalledTimes(1);
  });

  test('UsuariosPrestamos lista usuarios con libros prestados y maneja error GraphQL', async () => {
    const refetchMock = jest.fn();
    useQuery
      .mockReturnValueOnce({
        loading: false,
        error: undefined,
        refetch: refetchMock,
        data: {
          usuarios: [
            {
              id: 'usr-1',
              nombre: 'Camila Rojas',
              correo: 'camila.rojas@lecturasparatodos.cl',
              prestamos: [
                {
                  libroId: 'lib-1',
                  titulo: 'Cien años de soledad',
                  autor: 'Gabriel García Márquez',
                  isbn: '978-0307474728',
                  fechaPrestamo: '2026-12-01',
                  fechaDevolucion: '2026-12-22',
                },
              ],
            },
          ],
        },
      })
      .mockReturnValueOnce({
        loading: false,
        error: new Error('Error GraphQL usuarios'),
        data: null,
        refetch: refetchMock,
      });

    const { unmount } = renderConRuta(<UsuariosPrestamos />, '/usuarios', '/usuarios');
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    unmount();

    const user = userEvent.setup();
    renderConRuta(<UsuariosPrestamos />, '/usuarios', '/usuarios');
    expect(screen.getByText('Error al cargar usuarios')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(refetchMock).toHaveBeenCalledTimes(1);
  });
});