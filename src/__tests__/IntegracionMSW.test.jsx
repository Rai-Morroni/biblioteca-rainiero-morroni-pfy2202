import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { server } from '../mocks/server';
import { crearStore } from '../store/store';
import App from '../App';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function crearClienteTest() {
  return new ApolloClient({
    link: new HttpLink({ uri: 'http://localhost/graphql' }),
    cache: new InMemoryCache(),
  });
}

describe('Integración real con MSW (REST + GraphQL + Redux)', () => {
  test('limita el género Ficción a un máximo de 10 libros y navega al detalle GraphQL', async () => {
    const user = userEvent.setup();

    render(
      <Provider store={crearStore()}>
        <ApolloProvider client={crearClienteTest()}>
          <MemoryRouter initialEntries={['/']}>
            <App />
          </MemoryRouter>
        </ApolloProvider>
      </Provider>
    );

    const grilla = await screen.findByTestId('grilla-libros');
    const tarjetas = within(grilla).getAllByRole('article');

    // Aunque data.js tiene 11 libros de Ficción, el backend mock entrega máximo 10
    expect(tarjetas).toHaveLength(10);
    expect(screen.getByTestId('contador-libros')).toHaveTextContent(
      'Mostrando 10 libros (máximo 10 por género)'
    );

    // Navegar al detalle del primer libro (consumido vía GraphQL)
    await user.click(screen.getByTestId('btn-ver-libro-lib-1'));
    expect(await screen.findByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  });

  test('navega a Usuarios y Préstamos y carga el listado completo desde GraphQL', async () => {
    const user = userEvent.setup();

    render(
      <Provider store={crearStore()}>
        <ApolloProvider client={crearClienteTest()}>
          <MemoryRouter initialEntries={['/']}>
            <App />
          </MemoryRouter>
        </ApolloProvider>
      </Provider>
    );

    await screen.findByTestId('grilla-libros');
    await user.click(screen.getByTestId('nav-usuarios'));

    expect(await screen.findByTestId('lista-usuarios')).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Matías Silva')).toBeInTheDocument();
    expect(screen.getByText('2026-12-22')).toBeInTheDocument();
  });
});