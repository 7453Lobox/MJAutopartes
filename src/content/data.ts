const C = "/media/content/";
const T = "/media/tools/";

export const hero = {
  badge: "VALLE DEL CAUCA • +20 AÑOS DE EXPERIENCIA",
  title: "Expertos en Electrónica Automotriz y Transmisiones Automáticas",
  subtitle:
    "Diagnóstico computarizado de alta precisión, reparación especializada de cajas automáticas, mecánica multimarca y venta de repuestos garantizados. Encontramos la falla real para que no gastes de más.",
  slides: [
    "hero_carousel-image-1782449910", "hero_carousel-image-1782449696", "hero_carousel-image-1782449779",
    "hero_carousel-image-1782453428", "hero_carousel-image-1782449859", "hero_carousel-image-1782449886",
    "hero_carousel-image-1782449898", "hero_carousel-image-1782453734",
  ].map((f) => `${C}${f}.webp`),
  video: `${C}hero-mj-jeep-wrangler.webm`,
};

export const about = {
  badge: "Nuestra empresa",
  title: "MJ Autopartes",
  image: `${C}about-mj-fachada.webp`,
  paragraphs: [
    "Somos una empresa especializada en venta de repuestos y diagnóstico electrónico automotriz para toda clase de vehículos.",
    "Contamos con un equipo técnico capacitado y herramientas de diagnóstico profesionales para encontrar la falla real y venderte solo lo que tu vehículo necesita.",
  ],
  // PENDIENTE: confirmar cifras reales de MJ Autopartes.
  stats: [
    { number: 20, suffix: "+", label: "Años de experiencia" },
    { number: 3000, suffix: "+", label: "Clientes satisfechos" },
    { number: 98, suffix: "%", label: "Efectividad en diagnóstico" },
  ],
  features: [
    "Diagnóstico electrónico preciso",
    "Repuestos originales y alternativos",
    "Garantía en todos los servicios",
    "Atención personalizada",
  ],
};

export const services = {
  title: "Servicios automotrices especializados",
  subtitle:
    "Diagnóstico, pruebas y mantenimiento con equipos profesionales para garantizar el funcionamiento óptimo de tu vehículo.",
  items: [
    { icon: "battery", image: `${C}servicio-diagnostico-electronico.webp`, title: "Diagnóstico Electrónico", text: "Escáner automotriz multimarca para identificar fallas en sistemas eléctricos y electrónicos. Pruebas de sensores, actuadores y redes CAN para diagnosticar con precisión y reducir tiempos y costos." },
    { icon: "fuel", image: `${C}servicio-sistema-inyeccion.webp`, title: "Sistema de Inyección", text: "Diagnóstico y mantenimiento de inyectores, bombas de gasolina y sensores MAF/MAP. Verificación de presión de combustible para motores gasolina y diésel." },
    { icon: "zap", image: `${C}servicio-sistema-electrico.webp`, title: "Sistema Eléctrico", text: "Revisión de alternadores, motores de arranque, bobinas y sistemas de carga, verificando que cada componente funcione dentro de los parámetros del fabricante." },
    { icon: "cpu", image: `${C}servicio-centrales-ecm-ecu.webp`, title: "Centrales ECM/ECU", text: "Diagnóstico de unidades de control electrónico del motor, lectura y borrado de códigos y verificación de comunicación con los módulos." },
  ],
};

export const taller = {
  title: "Servicios especializados para Talleres",
  subtitle:
    "Equipos profesionales de diagnóstico para pruebas avanzadas de componentes eléctricos y electrónicos. Ayudamos a los talleres a reducir devoluciones y aumentar su productividad.",
  services: [
    { title: "Diagnóstico Computarizado Preciso", image: `${C}servicio-diagnostico-computarizado.webp`, text: "Lectura de códigos de error (DTC), monitoreo de datos en vivo y reseteo de luces de advertencia (Check Engine, ABS, Airbag) usando el escáner." },
    { title: "Análisis Avanzado de Señales", image: `${C}servicio-analisis-senales.webp`, text: "Diagnóstico de fallas complejas de encendido o pérdida de potencia verificando la sincronía del motor y redes de comunicación (CAN Bus) mediante osciloscopios." },
    { title: "Prueba de Componentes (Sin Desmontar)", image: `${C}servicio-prueba-componentes.webp`, text: "Activación directa de relés, bombas de combustible, ventiladores o luces usando comprobadores de circuitos, además de probar inyectores." },
    { title: "Simulación de Sensores y Actuadores", image: `${C}servicio-simulacion-sensores.webp`, text: "Uso de generadores de señal (PWM o análogas) para emular el funcionamiento de componentes sospechosos y descartar fallas en la ECU o cableado." },
    { title: "Rastreo de Cortocircuitos", image: `${C}servicio-rastreo-cortocircuitos.webp`, text: "Búsqueda rápida de líneas abiertas, caídas de voltaje, fugas de corriente o cortocircuitos en el arnés eléctrico principal." },
  ],
  tools: [
    { name: "Thinkscan Plus", image: `${T}thinkscan-plus-mj.webp`, what: "Escáner de diagnóstico automotriz (OBD2).", features: "Interfaz con pantalla táctil, conexión por cable OBD2 y menú gráfico para sistemas como motor e información de reparación.", use: "Se utiliza para escanear los módulos electrónicos del vehículo, leer y borrar códigos de falla, y acceder a funciones de mantenimiento." },
    { name: "YC600", image: `${T}yc600-mj.webp`, what: "Generador de señales automotrices.", features: "Cuenta con múltiples canales para señales Hall y magneto-eléctricas, además de perillas para ajustar la amplitud y pantalla digital.", use: "Sirve para simular señales de sensores (como el de posición de cigüeñal) y enviarlas a la computadora del auto para comprobar si esta las procesa correctamente." },
    { name: "FNIRSI 2D15P", image: `${T}fnirsi-2d15p-mj.webp`, what: "Osciloscopio digital de dos canales.", features: "Frecuencia de muestreo de 500MSa/s, ancho de banda de 100MHz, y un generador de señales integrado.", use: "Grafica señales eléctricas complejas en tiempo real, permitiendo ver el comportamiento exacto de sensores y redes de comunicación." },
    { name: "ZOYI ZT-703S / ANENG AOS02", image: `${T}aneng-aos02-mj.webp`, what: "Multímetros con osciloscopio digital integrado (True RMS).", features: "Equipos portátiles de mano que combinan las mediciones clásicas con una pantalla a color para visualizar formas de onda.", use: "Permiten realizar mediciones eléctricas rápidas y comprobar visualmente variaciones de voltaje o anomalías de señal sin necesidad de un osciloscopio grande." },
    { name: "Micsig (MHO14)", image: `${T}micsig-mho14-mj.webp`, what: "Osciloscopio digital de alta resolución tipo tablet.", features: "Ancho de banda de 100MHz-200MHz, muestreo de 1GSa/s, resolución vertical de 12Bits y pantalla táctil de gran formato.", use: "Ideal para análisis avanzado, como comparar la sincronización entre el árbol de levas y el cigüeñal con altísima precisión gráfica." },
    { name: "QDB-5A", image: `${T}qdb-5a-mj.webp`, what: "Herramienta automática de diagnóstico multifunción.", features: "Integra osciloscopio, generador de señales PWM, multímetro y controles físicos para ajustar frecuencias y ciclos de trabajo.", use: "Permite capturar anomalías con el osciloscopio y probar actuadores directamente (como válvulas) enviando señales moduladas por ancho de pulso (PWM)." },
    { name: "MN300", image: `${T}mn300-mj.webp`, what: "Simulador y comprobador de sensores automotrices.", features: "Soporta simulación de voltaje de 12-24V, señales de oxígeno (O2S), posición del acelerador (TPS), presión y flujo.", use: "Se usa para inyectar valores simulados en el arnés del vehículo, engañando a la computadora para verificar fallas." },
    { name: "TOPDIAG P200 Smart Hook", image: `${T}topdiag-p200-mj.webp`, what: "Comprobador inteligente de circuitos eléctricos (9-30V).", features: "Herramienta tipo sonda con pantalla a color que incluye funciones de prueba de relés, inyectores, diodos, osciloscopio básico y localizador.", use: "Sirve para diagnosticar el cableado aplicando voltaje directo, probar su activación y rastrear cortocircuitos de manera rápida." },
  ],
  gallery: [`${T}senales-osciloscopio.webp`],
};

export const brands = {
  badge: "Compatibilidad",
  title: "Marcas y fabricantes compatibles",
  subtitle: "Trabajamos con repuestos y componentes compatibles con las marcas más reconocidas del sector automotriz.",
  items: [
    ["BOSCH", 1782454205], ["DENSO", 1782454223], ["DELPHI", 1782454230], ["NGK", 1782454246],
    ["VALEO", 1782454264], ["HITACHI", 1782454272], ["HELLA", 1782454284], ["MAGNETI MARELLI", 1782454293],
    ["SYLVANIA", 1782454303], ["DORMAN", 1782454313], ["MOOG", 1782454324], ["MONROE", 1782454342],
    ["BILSTEIN", 1782454355], ["TRW", 1782454366], ["CHEVROLET", 1782454376], ["RENAULT", 1782454392],
    ["MAZDA", 1782454402], ["KIA", 1782454411], ["HYUNDAI", 1782454421], ["NISSAN", 1782454434], ["TOYOTA", 1782454440],
  ].map(([name, id]) => ({ name: name as string, image: `${C}brands-image-${id}.webp` })),
};

export const stories = {
  badge: "Casos de éxito",
  title: "Resultados que generan confianza",
  subtitle: "Cada diagnóstico es una oportunidad para demostrar nuestro compromiso con la calidad.",
  items: [
    { image: `${C}caso-bateria-descargada.webp`, title: "Batería que se descargaba", problem: "Vehículo con batería descargada recurrentemente. Se sospechaba falla en el alternador.", solution: "Análisis de señales con osciloscopio que identificó regulador de voltaje defectuoso.", result: "Reparación exitosa sin cambiar el alternador completo." },
    { image: `${C}caso-falla-arranque.webp`, title: "Falla de arranque", problem: "Motor de arranque no respondía. Se recomendaba reemplazo completo.", solution: "Prueba de circuito con TOPDIAG P200 que encontró una caída de voltaje en el cableado.", result: "Ahorro frente al reemplazo. Arranque funcionando al 100%." },
    { image: `${C}caso-pruebas-inyectores.webp`, title: "Pruebas de inyectores", problem: "Motor con tirones, consumo excesivo y código de falla de inyectores.", solution: "Escaneo con Thinkscan Plus y activación de inyectores sin desmontar.", result: "Se identificaron 2 inyectores obstruidos. Motor recuperó su rendimiento." },
    { image: `${C}caso-validacion-sensores.webp`, title: "Validación de sensores", problem: "Sensor de oxígeno con lecturas erróneas. Se dudaba entre sensor o cableado.", solution: "Simulación de señal O2S con MN300 directamente en el arnés.", result: "La falla era el conector. El cliente ahorró en un repuesto innecesario." },
    { image: `${C}caso-bomba-combustible.webp`, title: "Bomba de combustible", problem: "Vehículo no encendía, se presumía bomba de gasolina dañada.", solution: "Prueba de activación de la bomba con comprobador de circuitos.", result: "La bomba estaba bien; la falla era eléctrica. Compró solo lo necesario." },
  ],
};

export const whyUs = {
  badge: "Aliado estratégico",
  title: "¿Por qué los talleres nos eligen?",
  subtitle: "Somos aliados de los talleres automotrices porque entendemos sus necesidades y ofrecemos soluciones que mejoran su productividad.",
  image: `${C}whychoose-1783543539.webp`,
  workshopImage: `${C}diagnostico-mj-autopartes.webp`,
  items: [
    { icon: "stethoscope", title: "Diagnósticos precisos", text: "Equipos que garantizan resultados confiables." },
    { icon: "cpu", title: "Equipos especializados", text: "Tecnología de última generación para pruebas avanzadas." },
    { icon: "undo", title: "Reducción de devoluciones", text: "Componentes validados antes de su instalación." },
    { icon: "check", title: "Validación técnica antes de instalar", text: "Evite reclamaciones y pérdidas de tiempo." },
    { icon: "timer", title: "Atención rápida", text: "Respuesta ágil para mantener su taller en marcha." },
    { icon: "headset", title: "Soporte técnico", text: "Acompañamiento experto en cada diagnóstico." },
  ],
};

export const faq = [
  { q: "¿Realizan pruebas antes de vender?", a: "Sí. Podemos verificar el funcionamiento de componentes eléctricos y electrónicos con equipos como osciloscopios, simuladores de sensores y comprobadores de circuitos antes de la entrega." },
  { q: "¿Atienden talleres?", a: "Sí, somos aliados de talleres mecánicos y eléctricos. Ofrecemos diagnóstico computarizado, análisis de señales, prueba de componentes sin desmontar y rastreo de cortocircuitos." },
  { q: "¿Manejan garantía?", a: "Sí, nuestros productos y servicios cuentan con garantía. Los términos específicos se informan al momento de la compra." },
  { q: "¿Trabajan vehículos particulares?", a: "Sí, atendemos tanto talleres como propietarios de vehículos particulares con diagnóstico y venta de repuestos." },
  { q: "¿Qué equipos de diagnóstico utilizan?", a: "Escáner Thinkscan Plus, generador de señales YC600, osciloscopios FNIRSI 2D15P y Micsig MHO14, multímetros osciloscopio ZOYI/ANENG, QDB-5A, simulador MN300 y comprobador TOPDIAG P200." },
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos PSE, tarjetas débito y crédito, Nequi, Daviplata, transferencia bancaria y efectivo en nuestro punto de venta." },
  { q: "¿Cómo sé si el repuesto le sirve a mi carro?", a: "Cada producto indica marca, modelo y año compatibles. Si tienes dudas, usa el botón \"¿Sirve para mi vehículo?\" y envíanos por WhatsApp la marca, modelo, año, cilindraje o una foto de la pieza; te confirmamos antes de pagar." },
  { q: "¿Cuánto tarda el envío?", a: "En La Unión y el Valle del Cauca entregamos en 24 a 48 horas hábiles. Al resto de Colombia, entre 2 y 4 días hábiles según la transportadora y el destino." },
  { q: "¿Cómo hago un pedido?", a: "Agrega los repuestos al carrito, completa tus datos y envía el pedido por WhatsApp. Te confirmamos disponibilidad y forma de pago (NEQUI, transferencia o efectivo)." },
];

export type Product = { slug: string; name: string; category: string; description: string; price: number; compat: string; stock: string; image?: string };

const productImages = new Set(["inyector-bosch", "inyector-denso", "bomba-gasolina-electrica", "bomba-gasolina-mecanica"]);

// PENDIENTE: compatibilidad de ejemplo; reemplazar con datos reales por producto.
const compat: Record<string, string> = {"inyector-bosch": "Chevrolet Aveo / Renault Logan 2008-2016", "inyector-denso": "Toyota Corolla / Mazda 3 2010-2018", "bomba-gasolina-electrica": "Chevrolet Spark / Kia Picanto 2010-2020", "bomba-gasolina-mecanica": "Renault 4 / Renault 9 1980-1995", "sensor-maf": "Ford Fiesta / Mazda 3 2012-2018", "sensor-map": "Chevrolet Aveo / Optra 2006-2015", "sensor-oxigeno": "Renault Sandero / Logan 2010-2020", "sensor-ckp": "Chevrolet Spark GT / Sail 2011-2019", "bobina-encendido": "Renault Logan / Sandero 2008-2018", "bobina-cop": "Kia Rio / Hyundai Accent 2012-2019", "regulador-voltaje": "Chevrolet Aveo / Spark 2005-2016", "alternador-70a": "Renault Logan / Clio 2005-2015", "alternador-120a": "Toyota Hilux / Fortuner 2010-2020", "motor-arranque": "Mazda 3 / Mazda 2 2010-2019", "rele-arranque": "Universal 12V (multimarca)", "rele-multiproposito": "Universal 12V (multimarca)", "fusible-caja": "Universal (fusibles tipo cuchilla)", "modulo-encendido": "Chevrolet Corsa / Ford Fiesta 1998-2008", "amortiguador-delantero": "Chevrolet Spark / Aveo 2008-2018", "amortiguador-trasero": "Renault Logan / Sandero 2010-2020", "terminal-direccion": "Kia Picanto / Hyundai i10 2011-2020", "rotula-suspension": "Mazda 3 / Ford Focus 2010-2018"};

export const categories = [
  { slug: "electricos", name: "Repuestos Eléctricos" },
  { slug: "suspension", name: "Suspensión" },
] as const;

// PENDIENTE: reemplazar con el catálogo real de MJ Autopartes (ejemplos heredados).
export const products: Product[] = [
  ["inyector-bosch", "Inyector Bosch", "electricos", "Inyector de combustible Bosch. Compatible con motores gasolina y diésel de alta presión.", 185000],
  ["inyector-denso", "Inyector Denso", "electricos", "Inyector Denso de alta precisión para sistemas de inyección electrónica multipunto.", 165000],
  ["bomba-gasolina-electrica", "Bomba de Gasolina Eléctrica", "electricos", "Bomba de combustible eléctrica de alto flujo para sistemas de inyección modernos.", 220000],
  ["bomba-gasolina-mecanica", "Bomba de Gasolina Mecánica", "electricos", "Bomba de gasolina mecánica para vehículos de carburador.", 95000],
  ["sensor-maf", "Sensor MAF", "electricos", "Sensor de flujo de masa de aire. Mide la cantidad de aire que ingresa al motor.", 145000],
  ["sensor-map", "Sensor MAP", "electricos", "Sensor de presión absoluta del múltiple. Esencial para la mezcla aire-combustible.", 98000],
  ["sensor-oxigeno", "Sensor de Oxígeno", "electricos", "Sensor lambda (O2) para medición de gases de escape.", 125000],
  ["sensor-ckp", "Sensor CKP", "electricos", "Sensor de posición del cigüeñal para la sincronización del encendido.", 88000],
  ["bobina-encendido", "Bobina de Encendido", "electricos", "Bobina de encendido de alto rendimiento. Mejora la chispa y la combustión.", 75000],
  ["bobina-cop", "Bobina COP", "electricos", "Bobina sobre bujía. Encendido individual por cilindro.", 110000],
  ["regulador-voltaje", "Regulador de Voltaje", "electricos", "Regulador de voltaje para alternador. Controla la carga de la batería.", 45000],
  ["alternador-70a", "Alternador 70A", "electricos", "Alternador de 70 amperios para vehículos de gama media y popular.", 380000],
  ["alternador-120a", "Alternador 120A", "electricos", "Alternador de alto rendimiento para alta demanda eléctrica.", 520000],
  ["motor-arranque", "Motor de Arranque", "electricos", "Motor de arranque estándar. Potencia y confiabilidad.", 250000],
  ["rele-arranque", "Relé de Arranque", "electricos", "Relé de arranque universal.", 28000],
  ["rele-multiproposito", "Relé Multipropósito 12V", "electricos", "Relé de 12V con base para sistemas auxiliares.", 15000],
  ["fusible-caja", "Fusibles (surtido)", "electricos", "Kit de fusibles automotrices de varios amperajes.", 22000],
  ["modulo-encendido", "Módulo de Encendido", "electricos", "Módulo de control de encendido electrónico.", 95000],
  ["amortiguador-delantero", "Amortiguador Delantero", "suspension", "Amortiguador hidráulico delantero. Estabilidad y confort.", 120000],
  ["amortiguador-trasero", "Amortiguador Trasero", "suspension", "Amortiguador hidráulico trasero.", 110000],
  ["terminal-direccion", "Terminal de Dirección", "suspension", "Terminal de dirección interna/externa.", 45000],
  ["rotula-suspension", "Rótula de Suspensión", "suspension", "Rótula de suspensión superior e inferior.", 38000],
].map(([slug, name, category, description, price]) => ({ slug, name, category, description, price, compat: compat[slug as string] ?? "Consultar compatibilidad", stock: "En stock • Despacho inmediato", image: productImages.has(slug as string) ? `/media/products/${slug}.webp` : undefined }) as Product);

export const formatCOP = (n: number) => "$" + n.toLocaleString("es-CO", { maximumFractionDigits: 0 });

export const trustBar = [
  { icon: "truck", title: "Envíos Rápidos", text: "Despachos en La Unión, todo el Valle del Cauca y Colombia." },
  { icon: "shield", title: "Pagos 100% Seguros", text: "Aceptamos PSE, tarjetas, Nequi y transferencias." },
  { icon: "wrench", title: "Respaldo Técnico Real", text: "No somos solo una tienda; somos especialistas con +20 años de experiencia." },
  { icon: "badge", title: "Garantía Directa", text: "Repuestos originales y alternativos verificados antes del despacho." },
];

// Servicios para cliente final (página /servicios).
export const clientServices = {
  title: "Servicios para tu vehículo",
  subtitle: "Diagnóstico, reparación y mantenimiento para conductores particulares. Encontramos la falla real para que no gastes de más.",
  extra: [
    { title: "Transmisiones automáticas", text: "Diagnóstico y reparación especializada de cajas automáticas: cambios bruscos, patinaje, códigos de falla y mantenimiento de aceite." },
    { title: "Mecánica multimarca", text: "Mantenimiento preventivo y correctivo para todas las marcas: frenos, suspensión, dirección y sincronización." },
    { title: "Instalación certificada", text: "Compra tu repuesto en la tienda y agenda la instalación en nuestro taller con verificación final." },
  ],
};
