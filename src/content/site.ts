// Única fuente de datos de la marca. Cambiar aquí para re-marcar el sitio.
export const site = {
  name: "MJ Autopartes",
  legalName: "MJ Autopartes",
  tagline: "Repuestos y soluciones automotrices",
  url: "https://mjautopartes.xatrix.co",
  logo: "/media/brand/logo-mj-autopartes.webp",
  icon: "/icon-512.png",
  description:
    "MJ Autopartes: repuestos automotrices, diagnóstico electrónico computarizado y servicios especializados para talleres en Colombia.",
  // PENDIENTE: completar dirección, ciudad y teléfono de WhatsApp (solo dígitos, con indicativo, ej. 573001234567).
  address: "La Unión - Valle del Cauca",
  city: "La Unión",
  mapsUrl: "https://www.google.com/maps/place/La+Uni%C3%B3n,+Valle+del+Cauca/@4.5412292,-76.1343202,13z/data=!4m6!3m5!1s0x8e383f6dccbd3009:0x1279694f453a154!8m2!3d4.529823!4d-76.1088001!16s%2Fm%2F02qn6ln?entry=ttu&g_ep=EgoyMDI2MTExNi4wIKXMDSoASAFQAw%3D%3D",
  country: "CO",
  whatsapp: "573022525442",
  // WhatsApp de Servicios (agendar diagnóstico). Hoy es el mismo número.
  whatsappServices: "573022525442",
  // Número de contacto (pie de página y tarjeta de contacto).
  whatsappContact: "573205353642",
  phoneDisplay: "+57 320 5353642",
  email: "info.mjautopartes@gmail.com",
  social: {
    instagram: "https://www.instagram.com/mjautopartes.co/?hl=es-la",
    tiktok: "https://www.tiktok.com/@mjautopartes.co/",
    facebook: "https://www.facebook.com/p/mjautopartes.co/",
    youtube: "https://www.youtube.com/@WolfSeriesTV?sub_confirmation=1",
  },
  credit: { prefix: "Sitio desarrollado por", text: "Xatrix.co", url: "https://xatrix.co" },
} as const;

export const nav = [
  { label: "Inicio", href: "/#Inicio" },
  { label: "Nosotros", href: "/#Nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Talleres", href: "/talleres" },
  { label: "Tienda", href: "/productos" },
  { label: "FAQ", href: "/#FAQ" },
  { label: "Contacto", href: "/#Contacto" },
] as const;

export const paymentMethods = ["NEQUI", "Daviplata", "Transferencia bancaria", "Efectivo"] as const;
