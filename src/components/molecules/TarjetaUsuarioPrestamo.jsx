import { Link } from 'react-router';

/**
 * Muestra la ficha de un usuario de la biblioteca junto con la tabla
 * de libros solicitados en préstamo (título, autor, ISBN y fechas).
 */
export function TarjetaUsuarioPrestamo({ usuario }) {
  return (
    <article
      data-testid={`tarjeta-usuario-${usuario.id}`}
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#0b3b5b]">{usuario.nombre}</h2>
          <p className="text-xs text-slate-500">{usuario.correo}</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#e8f5f1] text-[#0b3b5b]">
          {usuario.prestamos.length} libros en préstamo
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-2 pr-4">Libro</th>
              <th className="py-2 pr-4">Autor</th>
              <th className="py-2 pr-4">ISBN</th>
              <th className="py-2 pr-4">Préstamo</th>
              <th className="py-2">Devolución</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {usuario.prestamos.map((prestamo) => (
              <tr key={`${usuario.id}-${prestamo.libroId}`} className="hover:bg-slate-50">
                <td className="py-2.5 pr-4 font-semibold text-[#0b3b5b]">
                  <Link
                    to={`/libros/${prestamo.libroId}`}
                    className="hover:underline"
                  >
                    {prestamo.titulo}
                  </Link>
                </td>
                <td className="py-2.5 pr-4 text-slate-700">{prestamo.autor}</td>
                <td className="py-2.5 pr-4 font-mono text-xs text-slate-500">
                  {prestamo.isbn}
                </td>
                <td className="py-2.5 pr-4 text-slate-700">{prestamo.fechaPrestamo}</td>
                <td className="py-2.5 font-semibold text-[#a8558a]">
                  {prestamo.fechaDevolucion}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}