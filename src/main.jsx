import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client/react';
import { store } from './store/store';
import { apolloClient } from './services/apolloClient';
import { BASE_URL } from './utils/baseUrl';
import './index.css';
import App from './App.jsx';

/**
 * Inicializa el Service Worker de MSW antes de montar React,
 * conectando los proveedores globales de Redux, Apollo Client y React Router.
 */
async function iniciarAplicacion() {
  const { worker } = await import('./mocks/browser');
  await worker.start({
    serviceWorker: {
      url: `${BASE_URL}mockServiceWorker.js`,
    },
    onUnhandledRequest: 'warn',
  });

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <ApolloProvider client={apolloClient}>
          <BrowserRouter basename={BASE_URL === '/' ? '/' : BASE_URL.replace(/\/$/, '')}>
            <App />
          </BrowserRouter>
        </ApolloProvider>
      </Provider>
    </StrictMode>
  );
}

iniciarAplicacion();