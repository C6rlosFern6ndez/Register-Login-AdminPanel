# Panel de Administración (AdminPanel)

Este proyecto es una aplicación web desarrollada con Angular, diseñada para funcionar como un panel de administración. Incluye funcionalidades de registro, inicio de sesión y gestión de usuarios, así como una estructura modular para facilitar la expansión.

## Estructura del Proyecto

El proyecto sigue la estructura estándar de Angular, con los componentes principales ubicados en `src/app`.

- `src/app/components`: Contiene componentes reutilizables, divididos en `elements` (botones, filtros de video, tarjetas de YouTube) y `layouts` (pie de página, barra de navegación, barra lateral, componentes de error).
- `src/app/guards`: Incluye guardias de ruta para proteger el acceso a ciertas partes de la aplicación (autenticación, administración, no autenticado).
- `src/app/models`: Define los modelos de datos, como `user.model.ts`.
- `src/app/pages`: Organiza las vistas principales de la aplicación, incluyendo `admin` (panel de administración), `auth` (login, registro) y `main` (página de inicio).
- `src/app/services`: Contiene servicios para la lógica de negocio, como `auth.service.ts`.
- `src/environments`: Configuración de entornos para desarrollo y producción.
- `src/styles.css`: Estilos globales de la aplicación.

## Tecnologías Utilizadas

- **Angular**: Framework principal para el desarrollo de la interfaz de usuario.
- **TypeScript**: Lenguaje de programación.
- **Express**: Utilizado para el renderizado del lado del servidor (SSR).

## Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

- `npm start`: Inicia el servidor de desarrollo. Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias alguno de los archivos fuente.
- `npm run build`: Compila el proyecto. Los artefactos de construcción se almacenarán en el directorio `dist/`.
- `npm run watch`: Ejecuta una compilación continua en modo de desarrollo.
- `npm test`: Ejecuta las pruebas unitarias a través de [Karma](https://karma-runner.github.io).
- `npm run serve:ssr:adminPanel`: Inicia la aplicación con renderizado del lado del servidor (SSR).

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/C6rlosFern6ndez/Register-Login-AdminPanel.git
   ```
2. Navega al directorio del proyecto:
   ```bash
   cd Register-Login-AdminPanel
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```

## Uso

Para iniciar la aplicación en modo de desarrollo:

```bash
npm start
```

Abre tu navegador y visita `http://localhost:4200/`.
