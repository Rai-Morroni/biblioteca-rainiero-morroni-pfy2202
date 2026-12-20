/**
 * Indicador de carga accesible para consultas REST y GraphQL.
 */
export function Spinner({ mensaje = 'Cargando información...' }) {
  return (
    <div
      role="status"
      aria-label={mensaje}
      className="flex flex-col items-center justify-center py-14 gap-3 text-slate-600"
    >
      <div className="w-9 h-9 border-4 border-slate-200 border-t-[#0b3b5b] rounded-full animate-spin" />
      <p className="text-sm font-medium">{mensaje}</p>
    </div>
  );
}