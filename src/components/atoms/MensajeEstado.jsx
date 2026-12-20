/**
 * Tarjeta de estado para mostrar mensajes de error o resultados vacíos,
 * con soporte opcional para reintentar la operación.
 */
export function MensajeEstado({ titulo, descripcion, tipo = 'info', onReintentar }) {
  const estilos =
    tipo === 'error'
      ? 'bg-rose-50 border-rose-200 text-rose-900'
      : 'bg-slate-50 border-slate-200 text-slate-700';

  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      className={`border rounded-2xl p-6 text-center max-w-lg mx-auto my-8 ${estilos}`}
    >
      <h3 className="text-lg font-bold mb-1">{titulo}</h3>
      <p className="text-sm opacity-90">{descripcion}</p>
      {onReintentar && (
        <button
          type="button"
          onClick={onReintentar}
          className="mt-4 px-5 py-2 bg-[#0b3b5b] text-white text-sm font-semibold rounded-full hover:bg-[#082c44] transition"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}