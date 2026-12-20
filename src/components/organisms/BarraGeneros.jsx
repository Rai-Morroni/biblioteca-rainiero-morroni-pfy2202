import { useDispatch, useSelector } from 'react-redux';
import { seleccionarGenero } from '../../store/bibliotecaSlice';
import { GENEROS_LITERARIOS } from '../../mocks/data';

const OPCIONES_GENERO = [
  { nombre: 'Ficción', icono: '📖' },
  { nombre: 'Historia', icono: '🏛️' },
  { nombre: 'Ciencia', icono: '🔬' },
  { nombre: 'Desarrollo Personal', icono: '🌱' },
  { nombre: 'Todos', icono: '📚' },
];

/**
 * Barra horizontal de géneros literarios que actualiza el estado global en Redux.
 */
export function BarraGeneros() {
  const dispatch = useDispatch();
  const generoActivo = useSelector((state) => state.biblioteca.generoActivo);

  return (
    <section aria-label="Filtrar por género literario" className="my-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {OPCIONES_GENERO.filter(
          (op) => op.nombre === 'Todos' || GENEROS_LITERARIOS.includes(op.nombre)
        ).map((op) => {
          const activo = generoActivo === op.nombre;
          return (
            <button
              key={op.nombre}
              type="button"
              data-testid={`genero-${op.nombre.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => dispatch(seleccionarGenero(op.nombre))}
              className={`flex flex-col items-center justify-center w-32 py-3 px-2 rounded-2xl border transition ${
                activo
                  ? 'bg-[#0b3b5b] text-white border-[#0b3b5b] shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#0b3b5b]'
              }`}
            >
              <span className="text-2xl mb-1" aria-hidden="true">
                {op.icono}
              </span>
              <span className="text-xs font-semibold text-center leading-tight">
                {op.nombre}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}