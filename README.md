# MJ Autopartes

Sitio web de MJ Autopartes. Aplicación Node.js (TanStack Start + React + Tailwind CSS) sin base de datos:
todo el contenido y las imágenes viven en este repositorio.

## Requisitos

- Node.js 22 o superior y npm.

## Puesta en marcha en un VPS

```sh
npm ci            # instala las dependencias exactas de package-lock.json
npm run build     # genera la carpeta .output/
npm start         # arranca el sitio en el puerto 3000
```

Variables de entorno opcionales al arrancar: `PORT` (por defecto 3000) y `HOST`.
Copia `.env.example` a `.env` antes de compilar si necesitas cambiar la URL pública.

Para dejarlo siempre encendido con PM2:

```sh
npm install -g pm2
PORT=3000 pm2 start .output/server/index.mjs --name mj-autopartes
pm2 save && pm2 startup
```

### HTTPS y proxy (obligatorio en producción)

El sitio envía cabeceras de seguridad que obligan al navegador a usar HTTPS, así que debe
publicarse detrás de Nginx (o Caddy) con certificado. El proxy también debe pasar la IP real
del visitante: sin ella el límite de peticiones trata a todos los visitantes como uno solo.

```nginx
server {
  server_name tudominio.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Después: `sudo certbot --nginx -d tudominio.com`.

## Desarrollo

```sh
npm install
npm run dev       # http://localhost:8080
npm test          # pruebas
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre, teléfonos, WhatsApp, redes | `src/content/site.ts` |
| Textos, servicios, catálogo, casos, herramientas | `src/content/data.ts` |
| Imágenes y videos | `public/media/` |
| Páginas | `src/routes/` |
| Secciones y componentes | `src/components/` |
| Mensajes de WhatsApp | `src/lib/whatsapp.ts` |
| Seguridad (bots, límite de peticiones, cabeceras) | `src/server.ts`, `src/lib/security.ts` |

Las claves privadas van solo en variables de entorno (`.env`, que no se sube al repositorio).
