import { createSlice } from '@reduxjs/toolkit';

/**
 * Slice de Redux encargado de centralizar el estado de navegación y filtrado
 * de la biblioteca (género literario activo y término de búsqueda global).
 */
const estadoInicial = {
  generoActivo: 'Ficción',
  terminoBusqueda: '',
};

const bibliotecaSlice = createSlice({
  name: 'biblioteca',
  initialState: estadoInicial,
  reducers: {
    seleccionarGenero(state, action) {
      state.generoActivo = action.payload;
    },
    actualizarBusqueda(state, action) {
      state.terminoBusqueda = action.payload;
    },
    limpiarFiltros(state) {
      state.generoActivo = 'Todos';
      state.terminoBusqueda = '';
    },
  },
});

export const { seleccionarGenero, actualizarBusqueda, limpiarFiltros } =
  bibliotecaSlice.actions;

export default bibliotecaSlice.reducer;