import { MARKETS, MARKET_FACTOR } from '../data/list';
import { RECIPES, recipeById } from '../data/recipes';
import type { Item, Market, Recipe, Slot, Version, Week } from '../types';

export const SLOTS: { id: Slot; label: string }[] = [
  { id: 'cafe', label: 'Café' },
  { id: 'almoco', label: 'Almoço' },
  { id: 'jantar', label: 'Jantar' },
];

export const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

// a demonstração se passa sempre na quarta, 11 de novembro
export const TODAY = { week: 1, day: 2 };
export const dateOf = (week: number, day: number) => {
  const date = new Date(2026, 10, 2 + week * 7 + day);
  return `${date.getDate()}/${date.getMonth() + 1}`;
};

const cents = (value: number) => Math.round(value * 100) / 100;

export function ingredientsOf(recipe: Recipe, version?: Version) {
  return recipe.ingredients.map(i => version?.swap[i[0]] ?? i);
}

/** As receitas são para 4 porções; o custo acompanha o tamanho da família. */
export function recipeCost(recipe: Recipe, people: number, version?: Version) {
  const base = ingredientsOf(recipe, version).reduce((sum, [, , price]) => sum + price, 0);
  return cents((base * people) / 4);
}

export function weekCost(week: Week, people: number) {
  return cents(
    SLOTS.flatMap(s => week[s.id]).reduce((sum, id) => {
      const recipe = recipeById(id);
      return sum + (recipe ? recipeCost(recipe, people) : 0);
    }, 0),
  );
}

export const priceAt = (item: Item, market: Market) =>
  cents(item.price * MARKET_FACTOR[market][item.aisle]);

export const listTotal = (items: Item[], market: Market) =>
  cents(items.reduce((sum, i) => sum + priceAt(i, market), 0));

export const compareMarkets = (items: Item[]) =>
  MARKETS.map(market => ({ market, total: listTotal(items, market) })).sort(
    (a, b) => a.total - b.total,
  );

/** Mês inicial: mesma base de receitas, girada a cada semana para não repetir o dia. */
export function defaultMonth(): Week[] {
  return [3, 0, 5, 2].map(shift => {
    const pick = (slot: Slot) => {
      const ids = RECIPES.filter(r => r.slot === slot).map(r => r.id);
      return ids.map((_, i) => ids[(i + shift) % ids.length]);
    };
    return { cafe: pick('cafe'), almoco: pick('almoco'), jantar: pick('jantar') };
  });
}

type PlanOptions = { limit: number; people: number; slots: Slot[]; repeat: boolean };

/**
 * Monta uma semana que cabe no limite: começa variando os pratos e, enquanto passar do valor,
 * troca o mais caro pelo mais barato que ainda pode entrar.
 */
export function planWeek({ limit, people, slots, repeat }: PlanOptions) {
  const maxTimes = repeat ? 2 : 1;
  const week: Week = { cafe: [], almoco: [], jantar: [] };
  for (const slot of slots) week[slot] = RECIPES.filter(r => r.slot === slot).map(r => r.id);

  const cost = (id: string) => recipeCost(recipeById(id)!, people);
  let total = weekCost(week, people);

  while (total > limit) {
    let best: { slot: Slot; day: number; id: string; saving: number } | null = null;
    for (const slot of slots) {
      const options = RECIPES.filter(
        r => r.slot === slot && week[slot].filter(id => id === r.id).length < maxTimes,
      );
      week[slot].forEach((id, day) => {
        for (const option of options) {
          const saving = cost(id) - cost(option.id);
          if (saving > 0.001 && (!best || saving > best.saving))
            best = { slot, day, id: option.id, saving };
        }
      });
    }
    if (!best) break;
    const { slot, day, id } = best as { slot: Slot; day: number; id: string };
    week[slot][day] = id;
    total = weekCost(week, people);
  }
  return { week, total, fits: total <= limit };
}
