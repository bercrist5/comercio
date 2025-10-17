# Proyecto de Comercio Electrónico

Este es un proyecto de comercio electrónico con un backend desarrollado en Laravel y un frontend en Vue.js.

## Tecnologías Utilizadas

### Backend
- PHP / Laravel
- MySQL

### Frontend
- JavaScript / Vue.js
- Vite
- Pinia
- Vue Router

## Cómo Empezar

Sigue estas instrucciones para tener el proyecto funcionando en tu máquina local.

### Prerrequisitos

Asegúrate de tener instalados los siguientes programas:
- PHP
- Composer
- Node.js
- NPM
- MySQL

### Instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/tu-repositorio.git
   cd tu-repositorio
   ```

2. **Configura el Backend:**
   - Navega al directorio `backend`:
     ```bash
     cd backend
     ```
   - Instala las dependencias de PHP:
     ```bash
     composer install
     ```
   - Crea una copia del archivo de entorno:
     ```bash
     cp .env.example .env
     ```
   - Genera la clave de la aplicación:
     ```bash
     php artisan key:generate
     ```
   - Configura la base de datos en el archivo `.env`.
   - Ejecuta las migraciones y los seeders:
     ```bash
     php artisan migrate --seed
     ```

3. **Configura el Frontend:**
   - Navega al directorio `frontend`:
     ```bash
     cd ../frontend
     ```
   - Instala las dependencias de Node.js:
     ```bash
     npm install
     ```

### Ejecución

1. **Inicia el servidor del Backend:**
   - Desde el directorio `backend`, ejecuta:
     ```bash
     php artisan serve
     ```
   - El backend estará disponible en `http://localhost:8000`.

2. **Inicia el servidor del Frontend:**
   - Desde el directorio `frontend`, ejecuta:
     ```bash
     npm run dev
     ```
   - El frontend estará disponible en `http://localhost:5173`.

Abre tu navegador y visita `http://localhost:5173` para ver la aplicación en funcionamiento.
