# Lecturas para Todos — Gestión Bibliotecaria

Aplicación web académica construida con React para consultar un catálogo bibliotecario, revisar la disponibilidad de copias y conocer los préstamos vigentes. El proyecto utiliza Redux Toolkit para filtros y búsqueda, React Router para la navegación, Apollo Client/GraphQL para datos detallados y MSW para simular REST y GraphQL sin depender de un backend externo.

## Estado actual

- Catálogo público directo, sin autenticación.
- 16 libros distribuidos en cuatro géneros: Ficción, Historia, Ciencia y Desarrollo Personal.
- Ficción limitada a 10 títulos por petición REST, aunque el catálogo completo conserva 11 títulos de ese género en los datos simulados.
- 4 usuarios con préstamos actualmente registrados.
- 4 rutas principales: catálogo, detalle, usuarios/préstamos y 404.
- Backend completamente simulado en el navegador mediante Mock Service Worker.
- Build de producción, lint y 15 pruebas unitarias y de integración verificadas actualmente.

## Funciones de la página

### Catálogo

- Muestra un banner institucional y acceso directo a **Usuarios y Préstamos**.
- Permite cambiar entre Ficción, Historia, Ciencia, Desarrollo Personal y Todos.
- Consulta el catálogo mediante `fetch` a la API REST simulada.
- Limita las respuestas por género a un máximo de 10 libros.
- Filtra en tiempo real por título, autor o ISBN desde el buscador global de la cabecera.
- Indica cuántos libros se muestran y permite limpiar los filtros.
- Presenta estados de carga, error con reintento y ausencia de coincidencias.

### Detalle de libro

- Se accede desde cada tarjeta con la ruta `/libros/:id`.
- Consulta la información completa mediante GraphQL y Apollo Client.
- Muestra género, año, ISBN, portada, copias disponibles y copias prestadas.
- Lista los prestatarios actuales junto con las fechas de préstamo y devolución.
- Incluye estados de carga, error con reintento y navegación de regreso al catálogo.

### Usuarios y préstamos

- Se consulta con GraphQL desde `/usuarios`.
- Presenta nombre y correo de cada usuario.
- Muestra los libros prestados, autor, ISBN y fechas de préstamo y devolución.

### Navegación y experiencia

- Cabecera fija con navegación entre Catálogo y Usuarios y Préstamos.
- El buscador devuelve automáticamente al catálogo si se usa desde otra ruta.
- Diseño responsivo con Tailwind CSS.
- Ruta desconocida con página 404 y opción de volver al catálogo.

## Tecnologías

- React 19
- Vite 8
- React Router 8
- Redux Toolkit y React Redux
- Apollo Client y GraphQL
- Mock Service Worker
- Tailwind CSS
- Jest, React Testing Library y MSW
- Cypress
- ESLint
- GitHub Pages

## Estructura relevante

```text
src/
├── components/
│   ├── atoms/              # Badge, mensajes y spinner
│   ├── molecules/          # Tarjetas de libros y usuarios
│   ├── organisms/          # Cabecera, navegación de géneros y pie
│   └── templates/          # Plantilla general con cabecera y pie
├── pages/                  # Catálogo, detalle, usuarios y página 404
├── services/               # Fetch REST y consultas Apollo/GraphQL
├── store/                  # Store y slice Redux
├── mocks/                  # Datos simulados y handlers de MSW
├── utils/                  # URL base y formatos de disponibilidad
└── __tests__/              # Pruebas unitarias e de integración

cypress/e2e/               # Pruebas end-to-end
```

## Instalación y ejecución local

Requisitos recomendados:

- Node.js 20 o superior
- npm

```bash
git clone https://github.com/Rai-Morroni/biblioteca-rainiero-morroni-pfy2202.git
cd biblioteca-rainiero-morroni-pfy2202
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173/`.

## Scripts disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con Vite. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente el build de producción. |
| `npm run lint` | Ejecuta ESLint sobre el proyecto. |
| `npm test` | Ejecuta las pruebas unitarias y de integración con Jest. |
| `npm run test:coverage` | Ejecuta Jest y genera el reporte de cobertura. |
| `npm run cy:open` | Abre Cypress en modo interactivo. |
| `npm run cy:run` | Ejecuta las pruebas Cypress una sola vez. |
| `npm run test:e2e` | Inicia Vite y ejecuta el flujo Cypress completo. |

## Calidad y pruebas

Verificación actual del proyecto:

- Lint: pasa sin errores.
- Build de producción: pasa correctamente.
- Jest: 4 suites y 15 pruebas pasan.
- Cobertura: 97.97% sentencias, 91.3% ramas, 100% funciones y 97.89% líneas.
- Cypress: incluye cuatro flujos para catálogo/búsqueda, detalle, usuarios/préstamos y rutas 404.

```bash
npm run lint
npm test
npm run test:coverage
npm run test:e2e
```

Para ejecutar Cypress con interfaz gráfica:

```bash
npm run dev
npm run cy:open
```

## Despliegue

El sitio está publicado en GitHub Pages:

https://rai-morroni.github.io/biblioteca-rainiero-morroni-pfy2202/

Para desplegar una nueva versión:

```bash
npm run deploy
```

`npm run deploy` ejecuta previamente el build y publica el contenido de `dist/` en GitHub Pages. Vite configura la base `/biblioteca-rainiero-morroni-pfy2202/` para producción y `/` para desarrollo.

## Autoría

Rainiero Morroni — Evaluación Final Transversal · Desarrollo Frontend II (PFY2202).