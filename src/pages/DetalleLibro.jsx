import { Link, useParams } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';
import { Badge } from '../components/atoms/Badge';
import { Spinner } from '../components/atoms/Spinner';
import { MensajeEstado } from '../components/atoms/MensajeEstado';
import { OBTENER_DETALLE_LIBRO } from '../services/queries';
import { obtenerEstiloDisponibilidad } from '../utils/formatoBiblioteca';

/**
 * Vista de detalle de un libro consultada mediante GraphQL (Apollo Client).
 * Muestra metadatos, disponibilidad de copias y tabla de prestatarios actuales.
 */
export function DetalleLibro() {
  const { id } = useParams();

  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_LIBRO, {
    variables: { libroId: id },
  });

  const libro = data?.detalleLibro;

  return (
    <PlantillaPrincipal>
      <Link
        to="/"
        data-testid="link-volver-catalogo"
        className="inline-flex items-center gap-1 text-sm font-semibold text-[#0b3b5b] hover:underline mb-6"
      >
        ← Volver al catálogo
      </Link>

      {loading && <Spinner mensaje="Cargando detalle del libro desde GraphQL..." />}

      {!loading && error && (
        <MensajeEstado
          tipo="error"
          titulo="Libro no disponible"
          descripcion={error.message}
          onReintentar={() => refetch()}
        />
      )}

      {!loading && !error && libro && (
        <div className="space-y-8">
          <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-start">
            <div
              className={`w-44 h-60 shrink-0 rounded-2xl bg-gradient-to-br ${libro.colorPortada} p-5 flex flex-col justify-between text-white shadow-md`}
            >
              <span className="text-xs uppercase font-bold text-white/80">{libro.genero}</span>
              <div>
                <p className="font-bold text-lg leading-snug">{libro.titulo}</p>
                <p className="text-xs text-white/85 mt-1">{libro.autor}</p>
              </div>
            </div>

            <div className="space-y-3 flex-1">
              <Badge texto={libro.genero} />
              <h1 className="text-3xl font-extrabold text-[#0b3b5b]">{libro.titulo}</h1>
              <p className="text-base text-slate-700">
                Autor: <strong>{libro.autor}</strong> · Año: {libro.anio}
              </p>
              <p className="text-sm font-mono text-slate-500">ISBN: {libro.isbn}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Badge
                  texto={`Copias disponibles: ${libro.copiasDisponibles}`}
                  clases={obtenerEstiloDisponibilidad(libro.copiasDisponibles)}
                />
                <Badge
                  texto={`Copias prestadas: ${libro.copiasPrestadas}`}
                  clases="bg-slate-200 text-slate-800 border-slate-300"
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#0b3b5b]">
              Usuarios con copias actualmente prestadas
            </h2>

            {libro.prestatarios.length === 0 ? (
              <MensajeEstado
                titulo="Todas las copias están disponibles"
                descripcion="Actualmente ningún usuario tiene copias prestadas de este título."
              />
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Usuario</th>
                      <th className="py-3 px-4">Fecha de préstamo</th>
                      <th className="py-3 px-4">Fecha de devolución</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {libro.prestatarios.map((p) => (
                      <tr key={p.usuarioId}>
                        <td className="py-3 px-4 font-semibold text-[#0b3b5b]">{p.nombre}</td>
                        <td className="py-3 px-4 text-slate-700">{p.fechaPrestamo}</td>
                        <td className="py-3 px-4 font-semibold text-[#a8558a]">
                          {p.fechaDevolucion}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </PlantillaPrincipal>
  );
}