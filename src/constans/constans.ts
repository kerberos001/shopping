export const CATEGORIES = 'categories';
export const ITEMS = 'items';
export const IS_DESKTOP = window.innerWidth >= 768;

// Definimos el tipo basado en los valores de las constantes
export type SelectedOptionType = typeof CATEGORIES | typeof ITEMS;
