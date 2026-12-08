# Portafolio — Eduardo Gómez Palacios

Landing page profesional construida con **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Three.js**, **GSAP + ScrollTrigger**, **Lenis** y **Lucide React**.

## Características principales

- Cortinilla de bienvenida estilo Apple `"hello"` con GSAP y Three.js.
- Fondo 3D `wireframe` con espectro Apple que se transforma por sección y reacciona al color del proyecto seleccionado.
- Modo oscuro (`#080B12`) y modo claro (`#F8FAFC`) con persistencia en `localStorage` y detección del sistema.
- Internacionalización inmediata **ES / EN** centralizada en `i18n/`.
- Carrusel infinito en GSAP con pausa al hover/touch y arrastre manual.
- Descarga directa de CV (`public/cv-EG.docx` o ruta configurable).
- Soporte para `prefers-reduced-motion` y fallback silencioso si WebGL no está disponible.

## Variables de entorno

Copia `.env.example` a `.env.local` (o configúralas en tu plataforma de despliegue):

```env
NEXT_PUBLIC_SITE_URL=https://tudominio.com
NEXT_PUBLIC_GITHUB_URL=
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_CV_URL=/cv-EG.docx
```

## Scripts

```bash
# Desarrollo
npm run dev

# Verificación de tipos y lint
npx tsc --noEmit
npm run lint

# Compilación de producción y arranque
npm run build
npm run start
```

## Despliegue en producción

1. Sube el repositorio a GitHub/GitLab.
2. Impórtalo en **Vercel** (o ejecuta `npm run build && npm run start` en tu servidor Node.js 20+).
3. Define `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GITHUB_URL` y `NEXT_PUBLIC_LINKEDIN_URL` en las variables de entorno del proyecto.
