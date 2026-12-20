/**
 * Etiqueta visual reutilizable para mostrar géneros o estado de copias.
 */
export function Badge({ texto, clases = 'bg-slate-100 text-slate-700 border-slate-200' }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${clases}`}>
      {texto}
    </span>
  );
}