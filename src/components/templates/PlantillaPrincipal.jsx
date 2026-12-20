import { CabeceraSitio } from '../organisms/CabeceraSitio';
import { PieSitio } from '../organisms/PieSitio';

export function PlantillaPrincipal({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#162433]">
      <CabeceraSitio />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">{children}</main>
      <PieSitio />
    </div>
  );
}