/* global describe, it, cy, beforeEach */

describe('Lecturas para Todos - Pruebas E2E con MSW (REST + GraphQL + Redux)', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('1. Carga el catálogo desde REST mock, limita Ficción a 10 libros y filtra por género y búsqueda', () => {
    cy.get('[data-testid="grilla-libros"]').should('be.visible');
    cy.get('[data-testid="grilla-libros"] article').should('have.length', 10);
    cy.get('[data-testid="contador-libros"]').should(
      'contain',
      'Mostrando 10 libros (máximo 10 por género)'
    );

    // Cambiar de género a Ciencia mediante BarraGeneros (Redux)
    cy.get('[data-testid="genero-ciencia"]').click();
    cy.contains('Género: Ciencia').should('be.visible');
    cy.contains('Cosmos').should('be.visible');

    // Buscar por autor en el buscador global
    cy.get('[data-testid="input-busqueda-global"]').type('Hawking');
    cy.contains('Breve historia del tiempo').should('be.visible');
    cy.contains('Cosmos').should('not.exist');
  });

  it('2. Navega al detalle de un libro y muestra copias y prestatarios desde GraphQL', () => {
    cy.get('[data-testid="btn-ver-libro-lib-1"]').click();

    cy.url().should('include', '/libros/lib-1');
    cy.contains('h1', 'Cien años de soledad').should('be.visible');
    cy.contains('978-0307474728').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
    cy.contains('2026-12-22').should('be.visible');
  });

  it('3. Navega a Usuarios y Préstamos y visualiza el detalle completo desde GraphQL', () => {
    cy.get('[data-testid="nav-usuarios"]').click();

    cy.url().should('include', '/usuarios');
    cy.get('[data-testid="lista-usuarios"]').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
    cy.contains('Matías Silva').should('be.visible');
    cy.contains('Sapiens: De animales a dioses').should('be.visible');
    cy.contains('2026-12-25').should('be.visible');
  });

  it('4. Maneja una ruta inexistente (404) y permite volver al catálogo principal', () => {
    cy.visit('/ruta-desconocida');

    cy.contains('404').should('be.visible');
    cy.contains('Volver al catálogo').click();

    cy.url().should('eq', 'http://localhost:5173/');
    cy.get('[data-testid="grilla-libros"]').should('be.visible');
  });
});