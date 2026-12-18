import type { Product } from './types';

export const PRODUCTS: Product[] = [
  { category: 'Frutas', price: 'R$ 1', stocked: true, name: 'Maçã' },
  { category: 'Frutas', price: 'R$ 1', stocked: true, name: 'Fruta-do-dragão' },
  { category: 'Frutas', price: 'R$ 2', stocked: false, name: 'Maracujá' },
  { category: 'Vegetais', price: 'R$ 2', stocked: true, name: 'Espinafre' },
  { category: 'Vegetais', price: 'R$ 4', stocked: false, name: 'Abóbora' },
  { category: 'Vegetais', price: 'R$ 1', stocked: true, name: 'Ervilha' },
];