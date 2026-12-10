# Hello World — Astro

Primera versión de tu web personal.

## Requisitos

- Node.js (versión LTS recomendada)
- npm

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre la URL que aparece en la terminal (normalmente http://localhost:4321).

## Comprobar la build

```bash
npm run build
npm run preview
```

Astro genera la web estática en `dist/`, que es la carpeta que se desplegará en Cloudflare Pages.

## Publicar en GitHub

Crea un repositorio vacío en GitHub y ejecuta desde esta carpeta:

```bash
git init
git add .
git commit -m "Initial Hello World website"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/personal-website.git
git push -u origin main
```

Después conecta el repositorio a Cloudflare Pages con:
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`
