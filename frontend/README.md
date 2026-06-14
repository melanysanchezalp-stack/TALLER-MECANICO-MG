# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# Taller Mecánico — Frontend

Aplicación frontend para el sistema de gestión de un Taller Mecánico,
construida con React.js + Vite y consumiendo la API REST (Node.js, Express, MongoDB).

## Stack Tecnológico

- React.js 18 con Vite
- React Router DOM (enrutamiento)
- Axios (consumo de API)
- Context API (manejo de estado / autenticación)
- React Icons
- React Toastify (notificaciones)
- CSS puro organizado por componente

## Instalación

1. Clonar el repositorio:

   git clone https://github.com/tu-usuario/taller-mecanico.git
   cd taller-mecanico/frontend

2. Instalar dependencias:

   npm install

## Configuración

Crear un archivo .env en la raíz del frontend:

   VITE_API_URL=http://localhost:4000/api

Asegúrate de que el backend esté corriendo en el puerto 4000.

## Ejecución

Modo desarrollo:

   npm run dev

La aplicación estará disponible en http://localhost:5173

Build para producción:

   npm run build
   npm run preview

## Estructura del Proyecto

   src/
   ├── assets/          Imágenes e íconos
   ├── components/      Componentes reutilizables (Navbar, Footer, Hero, etc.)
   ├── pages/           Páginas (Home, Services, Dashboard, etc.)
   ├── services/        Servicios Axios por módulo
   ├── context/         AuthContext (autenticación JWT)
   ├── routes/          AppRouter con rutas protegidas
   ├── styles/          Estilos globales y variables CSS
   ├── App.jsx
   └── main.jsx

## Funcionalidades

### Cliente (público)
- Landing page con hero, servicios, razones y contacto
- Catálogo de servicios y precios
- Formulario de agendar cita con validaciones
- Página de contacto con WhatsApp

### Administrador (protegido con JWT)
- Login con persistencia de sesión
- Dashboard con estadísticas (clientes, vehículos, servicios)
- CRUD de clientes con búsqueda
- CRUD de vehículos vinculados a clientes
- CRUD de reparaciones con estados (Pendiente, En Proceso, Terminado)
- Logout automático si el token expira

## Capturas Esperadas

- Landing page con hero y servicios
- Formulario de cita con confirmación (toast)
- Login del administrador
- Dashboard con tarjetas de estadísticas
- Tablas de clientes, vehículos y reparaciones