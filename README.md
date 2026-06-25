# Shopping List App

Aplicación web para gestionar listas de compras. Permite crear y eliminar listas, agregar ítems, marcarlos como comprados y eliminarlos. Se conecta a una API REST externa y ofrece una interfaz responsive con sidebar en desktop y navegación adaptada en móvil.

## Tecnologías

### Frontend

| Tecnología | Versión | Uso |
|---|---|---|
| [React](https://react.dev/) | 19 | Biblioteca de UI y componentes |
| [Vite](https://vite.dev/) | 7 | Bundler, servidor de desarrollo y build de producción |
| [JavaScript (JSX)](https://developer.mozilla.org/es/docs/Web/JavaScript) | ES2020+ | Componentes, páginas y layout |
| [TypeScript](https://www.typescriptlang.org/) | — | Modelos, stores, servicios y capa de API |
| [SCSS / Sass](https://sass-lang.com/) | 1.97 | Estilos con variables, mixins y CSS Modules |
| [Zustand](https://zustand.docs.pmnd.rs/) | 5 | Gestión de estado global (flujo de navegación y UI) |
| [Axios](https://axios-http.com/) | 1.13 | Cliente HTTP para consumir la API REST |

### Herramientas de desarrollo

| Tecnología | Versión | Uso |
|---|---|---|
| [ESLint](https://eslint.org/) | 9 | Linting con configuración flat |
| [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) | 7 | Reglas para hooks de React |
| [eslint-plugin-react-refresh](https://www.npmjs.com/package/eslint-plugin-react-refresh) | 0.4 | Soporte de Fast Refresh con Vite |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | 5 | Plugin de React para Vite (Fast Refresh) |

### Infraestructura y despliegue

| Tecnología | Uso |
|---|---|
| [Node.js](https://nodejs.org/) 20 (Alpine) | Etapa de build en Docker |
| [Nginx](https://nginx.org/) (stable-alpine) | Servidor web para servir la app en producción |
| [Docker](https://www.docker.com/) | Build multi-etapa (Node → Nginx) |

## Arquitectura

```
src/
├── components/     # Componentes reutilizables (ShoppingItem, AddItemForm, Sidebar)
├── constans/       # Constantes y tipos compartidos
├── layout/         # Layout principal (MainLayout)
├── models/         # Interfaces TypeScript (Item, ShoppingList)
├── pages/          # Página principal (ShoppingStore)
├── services/       # Capa de API (Axios + endpoints REST)
├── stores/         # Estado global con Zustand
└── styles/         # Variables y mixins SCSS globales
```

La app consume una API REST configurable mediante variable de entorno. Los endpoints principales son:

- `GET/POST /shopping-lists` — listar y crear listas
- `GET/POST/DELETE /items` — gestionar ítems de una lista
- `PATCH /status` — marcar ítems como comprados

## Requisitos

- [Node.js](https://nodejs.org/) 20+
- [npm](https://www.npmjs.com/)

## Instalación

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:9100/shopping/api/v1/
```

Si no se define, la app usa `http://localhost:9100/shopping/api/v1/` por defecto.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Genera el build de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

## Docker

Build y ejecución con Docker (multi-etapa: Node 20 → Nginx):

```bash
docker build -t shopping-list-app .
docker run -p 8080:80 shopping-list-app
```

La app quedará disponible en `http://localhost:8080`.

## Licencia

Proyecto privado.
