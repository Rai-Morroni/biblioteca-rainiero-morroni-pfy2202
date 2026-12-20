import { Link } from 'react-router';
import { Badge } from '../atoms/Badge';
import { obtenerEstiloDisponibilidad } from '../../utils/formatoBiblioteca';

/**
 * Muestra la ficha resumida de un libro en el catálogo:
 * portada, título, autor, ISBN, copias disponibles/prestadas y prestatarios actuales.
 */
export function TarjetaLibro({ libro }) {
  const {
    id,
    titulo,
    autor,
    isbn,
    genero,
    colorPortada,
    copiasDisponibles,
    copiasPrestadas,
    prestatarios,
  } = libro;

  return (
    <article
      data-testid={`tarjeta-libro-${id}`}
      className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition"
    >
      <div>
        {/* Portada editorial estilizada */}
        <div
          className={`h-40 rounded-xl bg-gradient-to-br ${colorPortada} p-4 flex flex-col justify-between text-white mb-4 shadow-inner`}
        >
          <span className="text-[11px] uppercase tracking-wider font-semibold text-white/80">
            {genero}
          </span>
          <div>
            <h3 className="font-bold text-base leading-snug line-clamp-2">{titulo}</h3>
            <p className="text-xs text-white/85 mt-1 truncate">{autor}</p>
          </div>
        </div>

        {/* Metadatos del libro */}
        <h2 className="font-bold text-sm text-[#0b3b5b] line-clamp-1">{titulo}</h2>
        <p className="text-xs text-slate-600 mt-0.5">por {autor}</p>
        <p className="text-[11px] text-slate-500 mt-1 font-mono">ISBN: {isbn}</p>

        {/* Estado de copias */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          <Badge
            texto={`Disponibles: ${copiasDisponibles}`}
            clases={obtenerEstiloDisponibilidad(copiasDisponibles)}
          />
          <Badge
            texto={`Prestadas: ${copiasPrestadas}`}
            clases="bg-slate-100 text-slate-700 border-slate-200"
          />
        </div>

        {/* Usuarios que actualmente tienen copias prestadas */}
        <div className="mt-3 pt-3 border-t border-slate-100">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
            En préstamo por:
          </p>
          {prestatarios.length > 0 ? (
            <ul className="mt-1 space-y-0.5 text-xs text-slate-700">
              {prestatarios.map((p) => (
                <li key={`${id}-${p.usuarioId}`} className="truncate">
                  • {p.nombre}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-400 italic mt-1">Sin préstamos activos</p>
          )}
        </div>
      </div>

      <Link
        to={`/libros/${id}`}
        data-testid={`btn-ver-libro-${id}`}
        className="mt-4 w-full text-center py-2 px-3 rounded-full text-xs font-semibold bg-[#0b3b5b] text-white hover:bg-[#082c44] transition"
      >
        Ver detalle y préstamos
      </Link>
    </article>
  );
}