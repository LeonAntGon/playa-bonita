# playa-bonita

Web de Playa Bonita · Departamentos costeros en Las Grutas, Río Negro.

Next.js (App Router, TypeScript, CSS propio).

```bash
npm install
npm run dev               # http://localhost:3000
npm run build && npm start
```

- **Datos:** `src/data/` (`site.ts` contacto, `units.ts` alojamientos y fotos, `reviews.ts` reseñas).
- **Páginas dinámicas:** `/alojamientos/[slug]` (carrusel, detalle y formulario de consulta por alojamiento).
- **Formulario:** mismos campos que La Norita (fechas, adultos/niños, nombre, WhatsApp con país, email, mascotas, motivo, notas). Al enviar abre WhatsApp con Ana y el alojamiento elegido. No hay botón flotante de WhatsApp.
- **Fotos y logo:** `node scripts/prep-media.mjs ..` los regenera desde las carpetas del cliente.
- **Skills de frontend usadas:** `.claude/skills/` (React de Vercel y web-quality de Addy Osmani).
- **Zentt:** por ahora no está conectado al sistema (pedido del cliente).
