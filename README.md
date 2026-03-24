# Instruman Energías Renovables - React + Tailwind

Proyecto listo para abrir en Visual Studio Code y desplegar en Vercel.

## Instalación
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## EmailJS
Este proyecto quedó preparado para enviar formularios sin backend propio usando EmailJS.

Debes reemplazar en `src/App.jsx` estos 3 valores:
- `YOUR_EMAILJS_SERVICE_ID`
- `YOUR_EMAILJS_TEMPLATE_ID`
- `YOUR_EMAILJS_PUBLIC_KEY`

Variables ubicadas al inicio del archivo:
```js
const EMAILJS_SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'
```

### Variables que también quedaron listas para completar
- `GOOGLE_ANALYTICS_ID = 'G-XXXXXXXXXX'`
- `META_PIXEL_ID = '123456789012345'`

## WhatsApp configurado
Número configurado:
`56996413287`

## Deploy en Vercel
1. Sube la carpeta a GitHub
2. Entra a Vercel
3. Importa el repositorio
4. Deploy

No necesita configuración especial adicional porque usa Vite.

## Personalización rápida
- Logo: `public/logo-instruman.png`
- Textos: `src/App.jsx`
- Correo: `contacto@instruman.cl`
- WhatsApp: `56996413287`

## Nota importante
No pude dejar EmailJS completamente funcional porque faltan tus credenciales reales de EmailJS y tampoco tus IDs definitivos de Google Analytics y Meta Pixel.
El proyecto quedó listo para que solo pegues esos valores y publiques.
