# Xperiencial Website

Portafolio de Servicios 2025.

## Tecnologías

- React 18
- Vite
- Framer Motion (Animaciones)
- Vanilla CSS Modules (Estilos)
- React Hook Form (Formularios)

## Desarrollo Local

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Despliegue en GitHub Pages

Este proyecto está configurado para ser compatible con GitHub Pages.

1. Asegúrate de configurar la propiedad `base` en `vite.config.js` si tu repositorio no está en la raíz del dominio user.github.io.
   - Ejemplo: `base: '/nombre-repo/'`

2. Construir el proyecto:
   ```bash
   npm run build
   ```

3. Subir el contenido de la carpeta `dist` a la rama `gh-pages`. (O usar una GitHub Action).

## EmailJS

El formulario de contacto requiere configuración de EmailJS.
Crea un archivo `.env` en la raíz (basado en `.env.example`) con tus credenciales.
