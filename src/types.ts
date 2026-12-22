export type Slot = 'cafe' | 'almoco' | 'jantar';
export type Market = 'Atacadão' | 'Assaí' | 'Mix Mateus' | 'Carrefour';
export type Aisle =
  'Hortifrúti' | 'Mercearia' | 'Açougue' | 'Laticínios' | 'Padaria' | 'Congelados';

export type Ingredient = [name: string, qty: string, price: number];

export type Version = { name: string; note: string; swap: Record<string, Ingredient> };

export type Recipe = {
  id: string;
  name: string;
  slot: Slot;
  emoji: string;
  minutes: number;
  /** quantidades e preços para 4 porções */
  ingredients: Ingredient[];
  steps: string[];
  tag?: string;
  versions?: Version[];
};

export type Item = {
  id: string;
  name: string;
  qty: string;
  aisle: Aisle;
  /** preço de referência no Atacadão */
  price: number;
  recipe: string;
};

export type Week = Record<Slot, string[]>;
