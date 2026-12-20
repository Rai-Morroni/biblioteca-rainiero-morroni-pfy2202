import { Link, useLocation, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { actualizarBusqueda } from '../../store/bibliotecaSlice';

/**
 * Cabecera principal inspirada en Bookstores.com:
 * barra superior informativa, logo, buscador conectado a Redux y navegación directa sin login.
 */
export function CabeceraSitio() {
  const dispatch = useDispatch();
  const terminoBusqueda = useSelector((state) => state.biblioteca.terminoBusqueda);
  const location = useLocation();
  const navigate = useNavigate();

  function manejarCambioBusqueda(e) {
    dispatch(actualizarBusqueda(e.target.value));
    if (location.pathname !== '/') {
      navigate('/');
    }
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      {/* Franja superior informativa */}
      <div className="bg-[#e8f5f1] text-[#0b3b5b] text-xs font-medium text-center py-1.5 px-4">
        Biblioteca Lecturas para Todos · Consulta abierta de catálogo y préstamos (sin inicio de sesión)
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl font-serif font-extrabold tracking-tight text-[#0b3b5b]">
            Lecturas<span className="text-[#a8558a]">ParaTodos</span>
          </span>
        </Link>

        {/* Buscador global sincronizado con el store de Redux */}
        <div className="w-full max-w-md">
          <label htmlFor="buscador-global" className="sr-only">
            Buscar por título, autor o ISBN
          </label>
          <input
            id="buscador-global"
            data-testid="input-busqueda-global"
            type="search"
            value={terminoBusqueda}
            onChange={manejarCambioBusqueda}
            placeholder="Buscar por título, autor o ISBN..."
            className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-300 rounded-full focus:outline-none focus:border-[#0b3b5b] focus:bg-white transition"
          />
        </div>

        <nav aria-label="Navegación principal" className="flex items-center gap-3 shrink-0">
          <Link
            to="/"
            data-testid="nav-catalogo"
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              location.pathname === '/'
                ? 'bg-[#e8f5f1] text-[#0b3b5b]'
                : 'text-slate-700 hover:text-[#0b3b5b]'
            }`}
          >
            Catálogo
          </Link>
          <Link
            to="/usuarios"
            data-testid="nav-usuarios"
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              location.pathname === '/usuarios'
                ? 'bg-[#0b3b5b] text-white'
                : 'bg-[#0b3b5b]/10 text-[#0b3b5b] hover:bg-[#0b3b5b] hover:text-white'
            }`}
          >
            Usuarios y Préstamos
          </Link>
        </nav>
      </div>
    </header>
  );
}