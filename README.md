# Gestión de Tiendas

Aplicación Vue.js para la gestión de tiendas y productos.

## Requisitos previos

- Node.js (v20.19.0 o superior)
- npm

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Instalar json-server (si no está instalado):

```bash
npm install -g json-server
```

## Inicialización

### 1. Iniciar el servidor JSON (puerto 3000)

En una terminal:

```bash
json-server --watch products.json --port 3000
```

### 2. Iniciar la aplicación Vue

En otra terminal:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173` (o el puerto que indique Vite).

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo Vite |
| `npm run build` | Compila el proyecto para producción |
| `npm run preview` | Vista previa de la build de producción |

## Estructura del proyecto

- `src/` - Código fuente de la aplicación Vue
- `products.json` - Datos mockeados para el servidor JSON
- `index.html` - Punto de entrada de la aplicación
