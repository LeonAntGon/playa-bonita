const whatsapp = "5492934445212";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Playa Bonita",
  tagline: "Departamentos costeros",
  url: process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000"),
  description:
    "Alquiler temporario en Las Grutas, Río Negro: pisos, estudio y casa playera a pocos pasos del mar, con patio y parrilla, cochera semicubierta y atención personal de Ana.",
  owner: "Ana Baraschi",
  address: "Colectora 330, Punta Bermeja 1325, Las Grutas, Río Negro",
  geo: { lat: -40.8067, lng: -65.0912 },
  mapsHref: "https://maps.app.goo.gl/CrsbW68Tg8Ndfeyu6",
  email: "anabaraschi@live.com",
  whatsapp,
  whatsappLabel: "+54 9 2934 44-5212",
  nav: [
    { href: "/#alojamientos", label: "Alojamientos" },
    { href: "/#experiencia", label: "La experiencia" },
    { href: "/#entorno", label: "Las Grutas" },
    { href: "/#resenas", label: "Reseñas" },
    { href: "/#ubicacion", label: "Ubicación" },
  ],
};

export const contactHref = (message: string, numero = whatsapp) => `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
