import bibliotecaReducer, {
  seleccionarGenero,
  actualizarBusqueda,
  limpiarFiltros,
} from '../store/bibliotecaSlice';
import {
  obtenerLibros,
  obtenerLibroPorId,
} from '../services/librosService';
import { obtenerEstiloDisponibilidad } from '../utils/formatoBiblioteca';

describe('Redux bibliotecaSlice, servicios REST y utilidades', () => {
  const fetchOriginal = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = fetchOriginal;
    jest.restoreAllMocks();
  });

  test('bibliotecaSlice actualiza género, búsqueda y limpia filtros correctamente', () => {
    let estado = bibliotecaReducer(undefined, { type: '@@INIT' });
    expect(estado).toEqual({ generoActivo: 'Ficción', terminoBusqueda: '' });

    estado = bibliotecaReducer(estado, seleccionarGenero('Ciencia'));
    expect(estado.generoActivo).toBe('Ciencia');

    estado = bibliotecaReducer(estado, actualizarBusqueda('Cosmos'));
    expect(estado.terminoBusqueda).toBe('Cosmos');

    estado = bibliotecaReducer(estado, limpiarFiltros());
    expect(estado).toEqual({ generoActivo: 'Todos', terminoBusqueda: '' });
  });

  test('obtenerEstiloDisponibilidad devuelve clases según cantidad de copias', () => {
    expect(obtenerEstiloDisponibilidad(0)).toContain('bg-rose-100');
    expect(obtenerEstiloDisponibilidad(2)).toContain('bg-amber-100');
    expect(obtenerEstiloDisponibilidad(5)).toContain('bg-emerald-100');
  });

  test('obtenerLibros consulta con y sin parámetro de género', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 'lib-1', titulo: 'Cien años de soledad' }],
    });

    await obtenerLibros('Ficción');
    expect(globalThis.fetch).toHaveBeenCalledWith('/api/libros?genero=Ficci%C3%B3n');

    await obtenerLibros('Todos');
    expect(globalThis.fetch).toHaveBeenLastCalledWith('/api/libros');
  });

  test('obtenerLibros lanza error cuando la respuesta HTTP falla', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });

    await expect(obtenerLibros('Ficción')).rejects.toThrow(
      'No se pudo cargar el catálogo de libros.'
    );
  });

  test('obtenerLibroPorId devuelve el libro o lanza error si no existe', async () => {
    globalThis.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: 'lib-1', titulo: 'Cien años de soledad' }),
      })
      .mockResolvedValueOnce({ ok: false });

    const libro = await obtenerLibroPorId('lib-1');
    expect(libro.titulo).toBe('Cien años de soledad');

    await expect(obtenerLibroPorId('lib-999')).rejects.toThrow(
      'No se encontró el libro solicitado.'
    );
  });
});