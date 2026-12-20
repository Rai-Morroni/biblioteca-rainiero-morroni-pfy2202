import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';
import { BarraGeneros } from '../components/organisms/BarraGeneros';
import { TarjetaLibro } from '../components/molecules/TarjetaLibro';
import { Spinner } from '../components/atoms/Spinner';
import { MensajeEstado } from '../components/atoms/MensajeEstado';
import { obtenerLibros } from '../services/librosService';
import { limpiarFiltros } from '../store/bibliotecaSlice';

/**
 * Página principal: muestra el banner institucional, el filtro por género
 * (consumiendo la API REST mock con límite de 10 libros por género) y el catálogo.
 */
export function CatalogoLibros() {
  const dispatch = useDispatch();
  const { generoActivo, terminoBusqueda } = useSelector((state) => state.biblioteca);

  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let activo = true;

    obtenerLibros(generoActivo)
      .then((datos) => {
        if (activo) {
          setLibros(datos);
          setError('');
        }
      })
      .catch((err) => {
        if (activo) {
          setError(err.message || 'Ocurrió un error al consultar el catálogo.');
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [generoActivo, intento]);

  function reintentarCarga() {
    setCargando(true);
    setError('');
    setIntento((prev) => prev + 1);
  }

  // Filtrado adicional en cliente por título, autor o ISBN
  const texto = terminoBusqueda.trim().toLowerCase();
  const librosVisibles = libros.filter(
    (libro) =>
      !texto ||
      libro.titulo.toLowerCase().includes(texto) ||
      libro.autor.toLowerCase().includes(texto) ||
      libro.isbn.toLowerCase().includes(texto)
  );

  return (
    <PlantillaPrincipal>
      {/* Banner principal inspirado en Bookstores.com */}
      <section className="rounded-3xl bg-gradient-to-r from-[#0d3b5c] via-[#1c2841] to-[#4a183b] text-white p-8 md:p-12 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-200">
            Gestión Bibliotecaria Digital
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Explora el catálogo de Lecturas para Todos
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            Consulta la disponibilidad de copias en tiempo real, filtra por género literario
            (hasta 10 títulos por género) y revisa los préstamos activos de nuestros usuarios.
          </p>
        </div>

        <Link
          to="/usuarios"
          className="px-6 py-3 rounded-full bg-[#a8558a] hover:bg-[#914375] text-white text-sm font-bold shadow transition shrink-0"
        >
          Ver usuarios y préstamos
        </Link>
      </section>

      {/* Selector de géneros conectado a Redux */}
      <BarraGeneros />

      {/* Encabezado de resultados */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#0b3b5b]">
            {generoActivo === 'Todos'
              ? 'Catálogo completo'
              : `Género: ${generoActivo}`}
          </h2>
          <p data-testid="contador-libros" className="text-xs text-slate-500 mt-0.5">
            Mostrando {librosVisibles.length} libros
            {generoActivo !== 'Todos' ? ' (máximo 10 por género)' : ''}
          </p>
        </div>

        {(terminoBusqueda || generoActivo !== 'Todos') && (
          <button
            type="button"
            data-testid="btn-limpiar-filtros"
            onClick={() => dispatch(limpiarFiltros())}
            className="text-xs font-semibold text-[#0b3b5b] hover:underline self-start sm:self-auto"
          >
            Ver todos los géneros
          </button>
        )}
      </div>

      {cargando && <Spinner mensaje="Cargando catálogo de libros..." />}

      {!cargando && error && (
        <MensajeEstado
          tipo="error"
          titulo="Error al cargar los libros"
          descripcion={error}
          onReintentar={reintentarCarga}
        />
      )}

      {!cargando && !error && librosVisibles.length === 0 && (
        <MensajeEstado
          titulo="Sin coincidencias"
          descripcion="No se encontraron libros que coincidan con tu búsqueda actual."
        />
      )}

      {!cargando && !error && librosVisibles.length > 0 && (
        <div
          data-testid="grilla-libros"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5"
        >
          {librosVisibles.map((libro) => (
            <TarjetaLibro key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </PlantillaPrincipal>
  );
}