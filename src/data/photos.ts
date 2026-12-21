import sizes from "./photo-sizes.json";

export type Photo = { src: string; alt: string; w: number; h: number };

export const photo = (name: keyof typeof sizes, alt: string): Photo => ({
  src: `/img/${name}.webp`,
  alt,
  w: sizes[name].w,
  h: sizes[name].h,
});

export const fachada = photo("fachada", "Frente de ladrillo visto con pórtico de madera y columnas blancas");
export const horno = photo("horno", "Horno de barro bajo un aromo, en el predio de Playa Bonita");
export const atardecer = photo("atardecer", "Atardecer sobre el mar de Las Grutas con la marea baja");
export const sanAntonio = photo("san-antonio", "Cartel de San Antonio Oeste con barcos pesqueros en el muelle");
