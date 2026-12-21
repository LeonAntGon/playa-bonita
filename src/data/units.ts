import { photo, type Photo } from "./photos";

export type Unit = {
  slug: string;
  name: string;
  short: string;
  kicker: string;
  summary: string;
  capacity: number;
  /** Máximo de niños dentro de la capacidad total. */
  maxKids: number;
  capacityLabel: string;
  beds: string;
  highlights: string[];
  groups: { title: string; items: string[] }[];
  photos: Photo[];
};

const tv = "TV smart con Netflix, HBO, Star+, Disney+ y tus apps de siempre";

export const units: Unit[] = [
  {
    slug: "piso-costero-planta-alta",
    name: "Piso costero, planta alta",
    short: "Piso costero",
    kicker: "Planta alta",
    summary: "Dos ambientes luminosos con patio privado y parrilla, pensados para dormir bien y cocinar sin faltantes.",
    capacity: 5,
    maxKids: 4,
    capacityLabel: "Hasta 4 o 5 pasajeros",
    beds: "Habitación formal + habitación flexible",
    highlights: ["Dos ambientes", "Patio con parrilla", "Baño con bañera", "Cochera exclusiva"],
    groups: [
      { title: "Cocina", items: ["Anafe, microondas, cafetera, tostadora y juguera", "Plancha de ropa", "Íntegramente equipada con utensilios y bazar"] },
      { title: "Descanso", items: ["Habitación formal y una segunda flexible", "Ropa de cama incluida", "Baño con antebaño y bañera"] },
      { title: "Confort", items: ["Aire acondicionado y alarma", tv] },
      { title: "Afuera", items: ["Patio privado con parrilla y mobiliario de exterior", "Estacionamiento interno semicubierto exclusivo por unidad, monitoreado las 24 hs"] },
    ],
    photos: [
      photo("u1-05", "Living luminoso con sofá cama, mesa ratona y aire acondicionado"),
      photo("u1-10", "Patio privado con parrilla de ladrillo, mesa y sillas de exterior"),
      photo("u1-03", "Comedor con mesa de madera y cocina equipada al fondo"),
      photo("u1-07", "Habitación con cama doble, ventilador de techo y placard"),
      photo("u1-04", "Cocina con anafe, microondas y heladera"),
      photo("u1-06", "Living con TV smart y mesa ratona blanca"),
      photo("u1-02", "Terraza de ingreso con reposeras rojas y pérgola"),
      photo("u1-01", "Puerta de ingreso del departamento 3 entre muros de ladrillo"),
      photo("u1-08", "Baño con antebaño y lavatorio con mesada de granito"),
      photo("u1-09", "Baño con bañera y mampara"),
    ],
  },
  {
    slug: "estudio-costero",
    name: "Estudio costero",
    short: "Estudio costero",
    kicker: "Cerca del mar",
    summary: "Un estudio pequeño y completo para escapadas de a dos, con patio cerrado y parrilla de uso privado.",
    capacity: 3,
    maxKids: 1,
    capacityLabel: "2 adultos + 1 niño",
    beds: "Cama doble + sofá cama de una plaza",
    highlights: ["Living integrado", "Patio cerrado con parrilla", "Aire acondicionado", "Cochera monitoreada"],
    groups: [
      { title: "Cocina", items: ["Horno a gas, microondas, cafetera, tostadora y juguera", "Plancha de ropa", "Íntegramente equipada con utensilios y bazar"] },
      { title: "Descanso", items: ["Una habitación con cama doble", "Sofá cama de una plaza en un living flexible e integrado"] },
      { title: "Confort", items: ["Aire acondicionado", tv] },
      { title: "Afuera", items: ["Patio cerrado con parrilla de uso privado", "Estacionamiento interno semicubierto, monitoreado las 24 hs"] },
    ],
    photos: [
      photo("u2-02", "Living con sofá cama, TV y espejo, con detalles playeros"),
      photo("u2-07", "Patio cerrado con banco blanco, plantas y cañizo"),
      photo("u2-03", "Dormitorio con cama doble y persiana corrediza"),
      photo("u2-01", "Comedor con mesa blanca frente a la ventana"),
      photo("u2-04", "Cocina con microondas, pava eléctrica y mesada"),
      photo("u2-05", "Comedor integrado con salida directa al patio"),
      photo("u2-08", "Banco de hierro y geranios rosados en el patio"),
      photo("u2-06", "Baño con cortina turquesa"),
      photo("u2-09", "Cochera interna semicubierta con el auto estacionado"),
    ],
  },
  {
    slug: "piso-costero-cerca-del-mar",
    name: "Piso costero, cerca del mar",
    short: "Piso costero",
    kicker: "Cerca del mar",
    summary: "Dos ambientes con patio y parrilla, terraza con pérgola y baño con hidromasaje según disponibilidad.",
    capacity: 5,
    maxKids: 4,
    capacityLabel: "Hasta 4 o 5 pasajeros",
    beds: "Habitación formal + habitación flexible",
    highlights: ["Dos ambientes", "Hidromasaje (consultar)", "Patio con parrilla", "Cochera exclusiva"],
    groups: [
      { title: "Cocina", items: ["Anafe, microondas, cafetera, tostadora y juguera", "Plancha de ropa", "Íntegramente equipada con utensilios y bazar"] },
      { title: "Descanso", items: ["Habitación formal y una segunda flexible", "Ropa de cama incluida", "Baño con hidromasaje (según disponibilidad, consultar)"] },
      { title: "Confort", items: ["Aire acondicionado y alarma", tv] },
      { title: "Afuera", items: ["Patio privado con parrilla y mobiliario de exterior", "Estacionamiento interno semicubierto exclusivo por unidad, monitoreado las 24 hs"] },
    ],
    photos: [
      photo("u3-10", "Living con sofá cama, mesa ratona y aire acondicionado"),
      photo("u3-09", "Terraza con pérgola, parrilla y mesa para comer al aire libre"),
      photo("u3-04", "Dormitorio con cama doble, almohadones a rayas y placard"),
      photo("u3-02", "Cocina comedor con mesa de madera y sillas blancas"),
      photo("u3-08", "Patio con parrilla, mesa blanca y sillas"),
      photo("u3-03", "Cocina con anafe, pava y heladera"),
      photo("u3-05", "Dormitorio con TV y cajonera blanca"),
      photo("u3-01", "Escalera y frente de ladrillo del complejo"),
      photo("u3-06", "Baño con lavatorio de granito"),
      photo("u3-07", "Baño con bañera y mampara de vidrio"),
    ],
  },
  {
    slug: "casa-playera",
    name: "Casa playera",
    short: "Casa playera",
    kicker: "A una cuadra del mar",
    summary: "Una casa de dos plantas con patio arbolado, parrilla y horno de barro, para compartir en familia o con amigos.",
    capacity: 6,
    maxKids: 5,
    capacityLabel: "Hasta 5 o 6 pasajeros",
    beds: "Dos habitaciones en planta alta",
    highlights: ["A una cuadra del mar", "Patio arbolado", "Parrilla y horno de barro", "Dos plantas"],
    groups: [
      { title: "Casa", items: ["Dos habitaciones en planta alta, ambas con aire acondicionado, ventilador de techo y TV LED", "Cocina íntegramente equipada", "Aire acondicionado en planta baja"] },
      { title: "Entretenimiento", items: [tv] },
      { title: "Afuera", items: ["Patio arbolado con parrilla y horno de barro", "Mesas y sillas de exterior", "Estacionamiento interno semicubierto"] },
    ],
    photos: [
      photo("u4-01", "Frente de ladrillo de la casa con balcón, al atardecer"),
      photo("u4-03", "Galería con pérgola, parrilla, horno de barro y mesa de exterior"),
      photo("u4-04", "Living con sofá cama, mesa ratona y escalera de madera"),
      photo("u4-09", "Dormitorio con cama doble, aire acondicionado y TV"),
      photo("u4-02", "Cocina con mesada de granito y mesa de madera"),
      photo("u4-05", "Living con sofá gris, TV y la puerta de ingreso"),
      photo("u4-07", "Habitación con cama individual, aire acondicionado y TV"),
      photo("u4-08", "Habitación con cuchetas y ventilador de techo"),
      photo("u4-10", "Cocina comedor con mesa de madera y sillas"),
      photo("u4-06", "Baño con bañera y revestimiento de piedra"),
    ],
  },
];

export const getUnit = (slug: string) => units.find((u) => u.slug === slug);
