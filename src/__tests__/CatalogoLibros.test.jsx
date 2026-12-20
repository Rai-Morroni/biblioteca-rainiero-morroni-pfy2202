import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { crearStore } from '../store/store';
import { CatalogoLibros } from '../pages/CatalogoLibros';
import { NoEncontrado } from '../pages/NoEncontrado';
import * as librosService from '../services/librosService';

const librosMock = [
  {
    id: 'lib-1',
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    isbn: '978-0307474728',
    genero: 'Ficción',
    colorPortada: 'from-[#0d3b5c] to-[#1e5c82]',
    copiasDisponibles: 3,
    copiasPrestadas: 2,
    prestatarios: [{ usuarioId: 'usr-1', nombre: 'Camila Rojas' }],
  },
  {
    id: 'lib-4',
    titulo: 'Pedro Páramo',
    autor: 'Juan Rulfo',
    isbn: '978-8437604183',
    genero: 'Ficción',
    colorPortada: 'from-[#3b2f2f] to-[#6b4f4f]',
    copiasDisponibles: 4,
    copiasPrestadas: 0,
    prestatarios: [],
  },
];

function renderConProveedores(componente, preloadedState) {
  const store = crearStore(preloadedState);
  return render(
    <Provider store={store}>
      <MemoryRouter>{componente}</MemoryRouter>
    </Provider>
  );
}

describe('Página CatalogoLibros y NoEncontrado', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('muestra libros, filtra por búsqueda global, muestra estado vacío y limpia filtros', async () => {
    jest.spyOn(librosService, 'obtenerLibros').mockResolvedValue(librosMock);
    const user = userEvent.setup();

    renderConProveedores(<CatalogoLibros />);

    expect(await screen.findByRole('heading', { level: 2, name: 'Cien años de soledad' })).toBeInTheDocument();
expect(screen.getByRole('heading', { level: 2, name: 'Pedro Páramo' })).toBeInTheDocument();
    expect(screen.getByText('Sin préstamos activos')).toBeInTheDocument();

    // Buscar texto sin coincidencias
    await user.type(screen.getByTestId('input-busqueda-global'), 'Inexistente');
    expect(screen.getByText('Sin coincidencias')).toBeInTheDocument();

    // Limpiar filtros desde el botón
    await user.click(screen.getByTestId('btn-limpiar-filtros'));
    expect(await screen.findByText('Catálogo completo')).toBeInTheDocument();
  });

  test('cambia de género usando la BarraGeneros conectada a Redux', async () => {
    const spy = jest.spyOn(librosService, 'obtenerLibros').mockResolvedValue(librosMock);
    const user = userEvent.setup();

    renderConProveedores(<CatalogoLibros />);
    await screen.findByRole('heading', { level: 2, name: 'Cien años de soledad' });

    await user.click(screen.getByTestId('genero-ciencia'));
    expect(await screen.findByText('Género: Ciencia')).toBeInTheDocument();
    expect(spy).toHaveBeenCalledWith('Ciencia');
  });

  test('muestra alerta de error cuando falla la API REST y permite reintentar', async () => {
    const spy = jest
      .spyOn(librosService, 'obtenerLibros')
      .mockRejectedValueOnce(new Error('Falla de conexión'))
      .mockResolvedValueOnce(librosMock);
    const user = userEvent.setup();

    renderConProveedores(<CatalogoLibros />);

    expect(await screen.findByText('Error al cargar los libros')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(await screen.findByRole('heading', { level: 2, name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(2);
  });

  test('NoEncontrado muestra el código 404 y el enlace de retorno al catálogo', () => {
    renderConProveedores(<NoEncontrado />);

    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al catálogo/i })).toHaveAttribute('href', '/');
  });
});