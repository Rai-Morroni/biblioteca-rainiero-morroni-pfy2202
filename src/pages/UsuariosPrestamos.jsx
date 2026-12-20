import { useQuery } from '@apollo/client/react';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';
import { TarjetaUsuarioPrestamo } from '../components/molecules/TarjetaUsuarioPrestamo';
import { Spinner } from '../components/atoms/Spinner';
import { MensajeEstado } from '../components/atoms/MensajeEstado';
import { OBTENER_USUARIOS_CON_PRESTAMOS } from '../services/queries';

/**
 * Página de usuarios y préstamos activos consumida mediante GraphQL (Apollo Client).
 * Muestra el nombre de cada usuario, libros prestados (título, autor, ISBN) y fechas.
 */
export function UsuariosPrestamos() {
  const { data, loading, error, refetch } = useQuery(OBTENER_USUARIOS_CON_PRESTAMOS);

  const usuarios = data?.usuarios || [];

  return (
    <PlantillaPrincipal>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#0b3b5b]">Usuarios y Préstamos</h1>
        <p className="text-sm text-slate-600 mt-1">
          Detalle actualizado de los lectores con préstamos vigentes, datos del libro y fechas de devolución.
        </p>
      </div>

      {loading && <Spinner mensaje="Cargando usuarios y préstamos desde GraphQL..." />}

      {!loading && error && (
        <MensajeEstado
          tipo="error"
          titulo="Error al cargar usuarios"
          descripcion={error.message}
          onReintentar={() => refetch()}
        />
      )}

      {!loading && !error && usuarios.length > 0 && (
        <div data-testid="lista-usuarios" className="space-y-6">
          {usuarios.map((usuario) => (
            <TarjetaUsuarioPrestamo key={usuario.id} usuario={usuario} />
          ))}
        </div>
      )}
    </PlantillaPrincipal>
  );
}