import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import { ITEMS, START_CHECKED } from './data/list';
import { defaultMonth } from './lib/plan';
import type { Item, Market, Slot, Week } from './types';

type State = {
  people: number;
  budget: number;
  market: Market;
  month: Week[];
  items: Item[];
  checked: string[];
  toast: string | null;
};

type Action =
  | { type: 'profile'; people?: number; budget?: number; market?: Market }
  | { type: 'swap'; week: number; slot: Slot; day: number; id: string }
  | { type: 'save-week'; week: number; plan: Week }
  | { type: 'toggle'; id: string }
  | { type: 'add-item'; item: Item }
  | { type: 'remove-item'; id: string }
  | { type: 'reset-list' }
  | { type: 'toast'; text: string | null };

const KEY = 'smart-grocery';

const initial = (): State => ({
  people: 4,
  budget: 1200,
  market: 'Atacadão',
  month: defaultMonth(),
  items: ITEMS,
  checked: START_CHECKED,
  toast: null,
});

function load(): State {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return { ...initial(), ...JSON.parse(saved), toast: null };
  } catch {
    // armazenamento bloqueado ou inválido: segue com os dados de exemplo
  }
  return initial();
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'profile': {
      const { type: _, ...profile } = action;
      return { ...state, ...profile };
    }
    case 'swap':
      return {
        ...state,
        month: state.month.map((week, i) =>
          i === action.week
            ? {
                ...week,
                [action.slot]: week[action.slot].map((id, d) =>
                  d === action.day ? action.id : id,
                ),
              }
            : week,
        ),
        toast: 'Refeição trocada',
      };
    case 'save-week':
      return {
        ...state,
        // refeições que não entraram no plano continuam como estavam
        month: state.month.map((week, i) =>
          i === action.week
            ? {
                cafe: action.plan.cafe.length ? action.plan.cafe : week.cafe,
                almoco: action.plan.almoco.length ? action.plan.almoco : week.almoco,
                jantar: action.plan.jantar.length ? action.plan.jantar : week.jantar,
              }
            : week,
        ),
        toast: 'Cardápio salvo na semana 2',
      };
    case 'toggle':
      return {
        ...state,
        checked: state.checked.includes(action.id)
          ? state.checked.filter(id => id !== action.id)
          : [...state.checked, action.id],
      };
    case 'add-item':
      return {
        ...state,
        items: [...state.items, action.item],
        toast: `${action.item.name} entrou na lista`,
      };
    case 'remove-item':
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.id),
        checked: state.checked.filter(id => id !== action.id),
      };
    case 'reset-list':
      return { ...state, items: ITEMS, checked: [], toast: 'Lista da semana pronta' };
    case 'toast':
      return { ...state, toast: action.text };
  }
}

const StoreContext = createContext<{ state: State; dispatch: Dispatch<Action> }>(null!);
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // sem armazenamento, o app funciona só nesta visita
    }
  }, [state]);

  useEffect(() => {
    if (!state.toast) return;
    const timer = setTimeout(() => dispatch({ type: 'toast', text: null }), 2600);
    return () => clearTimeout(timer);
  }, [state.toast]);

  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>;
}
