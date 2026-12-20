import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Servidor de MSW en memoria para pruebas de integración con Jest.
export const server = setupServer(...handlers);