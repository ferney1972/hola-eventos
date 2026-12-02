// lib/empresa.ts
// ─────────────────────────────────────────────────────────────
// DATOS DE LA EMPRESA — un solo sitio para todo.
// Los rellena Charly. Los campos vacíos ("") no se muestran en la web.
// ⚠️ Antes de publicar: completar titular, NIF y dirección (lo exige la LSSI).
// ─────────────────────────────────────────────────────────────

export const empresa = {
  marca: "Hola Eventos",
  titular: "Eventos Valsan S.L.", // Razón social con la que se factura
  nif: "B88084827", // CIF
  direccion: "Calle Libertad, 39, 1º C, 28340", // Domicilio social
  localidad: "Valdemoro (Madrid)", // localidad del domicilio social (legal)
  base: "Humanes de Madrid", // desde donde trabajamos (la que ve el cliente y Google)
  email: "hola@holaeventos.es",
  telefono: "640 65 18 51",
  telefonoIntl: "+34640651851",
  whatsapp: "34640651851",
  horario: "De 9:00 a 20:00",
  zona: "Madrid capital y toda la Comunidad de Madrid",
  web: "https://holaeventos.es",
  registroMercantil: "", // solo si es S.L.: "Inscrita en el R.M. de Madrid, Tomo..., Folio..., Hoja..."
  fechaLegal: "diciembre de 2026",
};

// ─────────────────────────────────────────────────────────────
// OPINIONES DE CLIENTES — solo reseñas REALES (p. ej. copiadas de Google).
// Mientras la lista esté vacía, la sección no aparece en la web.
// ─────────────────────────────────────────────────────────────
export type Opinion = {
  nombre: string; // "María G."
  evento?: string; // "Fiesta de 15 años en Leganés"
  texto: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
  fuente?: string; // "Google"
};

export const opiniones: Opinion[] = [
  {
    nombre: "Michelle C.",
    evento: "Cena de Friendsgiving en Madrid",
    texto:
      "¡Excelente experiencia con Hola Eventos! Alquilé mesas y sillas para mi cena de Friendsgiving en Madrid.",
    estrellas: 5,
    fuente: "Google",
  },
  {
    nombre: "Galilea D.",
    texto:
      "Excelente servicio. Súper atentos, muy buena calidad de las cosas y un servicio muy completo. Te asesoran escogiendo lo que mejor va a ir para el venue que tengan y se encargan de todo, desde montaje hasta desmontaje.",
    estrellas: 5,
    fuente: "Google",
  },
  {
    nombre: "Elena S.",
    texto: "Muy serios y profesionales.",
    estrellas: 5,
    fuente: "Google",
  },
  {
    nombre: "Israel A.",
    texto: "Mejor sitio para alquilar mesas de España.",
    estrellas: 5,
    fuente: "Google",
  },
];

// Enlace a la ficha de Google para "Ver todas las opiniones" (opcional)
export const urlResenasGoogle = "";
