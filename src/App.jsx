import { Routes, Route } from 'react-router';
import { CatalogoLibros } from './pages/CatalogoLibros';
import { DetalleLibro } from './pages/DetalleLibro';
import { UsuariosPrestamos } from './pages/UsuariosPrestamos';
import { NoEncontrado } from './pages/NoEncontrado';

/**
 * Definición de rutas SPA con React Router.
 * Acceso directo al catálogo principal sin pantalla de inicio de sesión.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CatalogoLibros />} />
      <Route path="/libros/:id" element={<DetalleLibro />} />
      <Route path="/usuarios" element={<UsuariosPrestamos />} />
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  );
}