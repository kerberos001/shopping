export const CATEGORIES = 'categories';
export const ITEMS = 'items';
export function isDesktop() {
	return window.innerWidth >= 768;
}

// Definimos el tipo basado en los valores de las constantes
export type SelectedOptionType = typeof CATEGORIES | typeof ITEMS;
