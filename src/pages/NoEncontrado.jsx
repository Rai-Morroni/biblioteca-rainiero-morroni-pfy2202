import { Link } from 'react-router';
import { PlantillaPrincipal } from '../components/templates/PlantillaPrincipal';

export function NoEncontrado() {
  return (
    <PlantillaPrincipal>
      <div className="text-center py-20 space-y-4">
        <h1 className="text-6xl font-extrabold text-[#0b3b5b]">404</h1>
        <p className="text-slate-600">La página que buscas no existe en la biblioteca.</p>
        <Link
          to="/"
          className="inline-block px-6 py-2.5 bg-[#0b3b5b] text-white text-sm font-semibold rounded-full hover:bg-[#082c44] transition"
        >
          Volver al catálogo
        </Link>
      </div>
    </PlantillaPrincipal>
  );
}