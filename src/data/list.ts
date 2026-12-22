import type { Aisle, Item, Market } from '../types';

export const MARKETS: Market[] = ['Atacadão', 'Assaí', 'Mix Mateus', 'Carrefour'];

// quanto cada mercado cobra, por corredor, em relação ao Atacadão (valores de exemplo)
export const MARKET_FACTOR: Record<Market, Record<Aisle, number>> = {
  Atacadão: { Hortifrúti: 1, Mercearia: 1, Açougue: 1, Laticínios: 1, Padaria: 1, Congelados: 1 },
  Assaí: {
    Hortifrúti: 1.06,
    Mercearia: 0.98,
    Açougue: 1.02,
    Laticínios: 1.01,
    Padaria: 1.05,
    Congelados: 0.97,
  },
  'Mix Mateus': {
    Hortifrúti: 0.94,
    Mercearia: 1.05,
    Açougue: 1.03,
    Laticínios: 1.06,
    Padaria: 1,
    Congelados: 1.04,
  },
  Carrefour: {
    Hortifrúti: 1.12,
    Mercearia: 1.1,
    Açougue: 1.09,
    Laticínios: 1.12,
    Padaria: 1.15,
    Congelados: 1.08,
  },
};

export const AISLES: Aisle[] = [
  'Hortifrúti',
  'Mercearia',
  'Açougue',
  'Laticínios',
  'Padaria',
  'Congelados',
];

const item = (
  id: string,
  name: string,
  qty: string,
  aisle: Aisle,
  price: number,
  recipe: string,
): Item => ({
  id,
  name,
  qty,
  aisle,
  price,
  recipe,
});

export const ITEMS: Item[] = [
  item('tomate', 'Tomate', '2 kg', 'Hortifrúti', 13.8, 'Peixe ao forno'),
  item('cebola', 'Cebola', '1 kg', 'Hortifrúti', 5.49, 'Carne moída com purê'),
  item('banana', 'Banana prata', '2 dúzias', 'Hortifrúti', 11.9, 'Vitamina de banana'),
  item('batata', 'Batata', '2 kg', 'Hortifrúti', 11.98, 'Carne moída com purê'),
  item('couve', 'Couve', '1 maço', 'Hortifrúti', 4.5, 'Feijoada leve'),
  item('alho', 'Alho', '200 g', 'Hortifrúti', 6.9, 'Frango assado e salada'),
  item('cheiro-verde', 'Cheiro-verde', '2 maços', 'Hortifrúti', 5, 'Galinhada'),
  item('arroz', 'Arroz tipo 1', '5 kg', 'Mercearia', 27.9, 'Arroz carreteiro'),
  item('feijao', 'Feijão carioca', '3 × 1 kg', 'Mercearia', 23.97, 'Sopa de feijão'),
  item('flocao', 'Flocão de milho', '4 × 500 g', 'Mercearia', 9.96, 'Cuscuz com ovo'),
  item('oleo', 'Óleo de soja', '2 × 900 ml', 'Mercearia', 15.98, 'Uso geral'),
  item('goma', 'Goma de tapioca', '1 kg', 'Mercearia', 8.9, 'Tapioca com queijo'),
  item('cafe', 'Café torrado', '500 g', 'Mercearia', 21.9, 'Uso geral'),
  item('molho', 'Molho de tomate', '4 sachês', 'Mercearia', 11.6, 'Strogonoff de frango'),
  item('champignon', 'Champignon', '2 × 100 g', 'Mercearia', 9.2, 'Strogonoff de frango'),
  item('frango', 'Peito de frango', '3 kg', 'Açougue', 47.7, 'Frango assado e salada'),
  item('carne', 'Carne moída', '2 kg', 'Açougue', 59.8, 'Carne moída com purê'),
  item('ovos', 'Ovos', '30 un', 'Açougue', 21.9, 'Omelete de legumes'),
  item('queijo', 'Queijo coalho', '400 g', 'Laticínios', 19.9, 'Tapioca com queijo'),
  item('leite', 'Leite', '6 × 1 L', 'Laticínios', 29.94, 'Vitamina de banana'),
  item('creme', 'Creme vegetal', '3 × 200 g', 'Laticínios', 12.6, 'Strogonoff de frango'),
  item('manteiga', 'Manteiga', '200 g', 'Laticínios', 11.9, 'Pão com ovo'),
  item('pao', 'Pão francês', '1 kg', 'Padaria', 15.9, 'Pão com ovo'),
  item('pao-forma', 'Pão de forma', '2 un', 'Padaria', 15.98, 'Sanduíche natural'),
  item('wrap', 'Pão wrap', '2 pacotes', 'Padaria', 17.8, 'Wrap de frango'),
  item('tilapia', 'Filé de tilápia', '800 g', 'Congelados', 43.8, 'Peixe ao forno'),
];

export const START_CHECKED = [
  'tomate',
  'cebola',
  'arroz',
  'feijao',
  'ovos',
  'oleo',
  'leite',
  'alho',
];
