import { configureStore } from '@reduxjs/toolkit';
import bibliotecaReducer from './bibliotecaSlice';

/**
 * Crea una instancia del store de Redux.
 * Exportar la función fábrica facilita aislar el estado en las pruebas unitarias.
 */
export function crearStore(preloadedState) {
  return configureStore({
    reducer: {
      biblioteca: bibliotecaReducer,
    },
    preloadedState,
  });
}

export const store = crearStore();