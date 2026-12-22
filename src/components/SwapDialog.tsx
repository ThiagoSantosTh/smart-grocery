import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { RECIPES, recipeById } from '../data/recipes';
import { brl } from '../lib/format';
import { DAYS, recipeCost, SLOTS } from '../lib/plan';
import { useStore } from '../store';
import type { Slot } from '../types';

export type Cell = { week: number; slot: Slot; day: number };

export function SwapDialog({ cell, onClose }: { cell: Cell; onClose: () => void }) {
  const { state, dispatch } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const current = recipeById(state.month[cell.week][cell.slot][cell.day])!;
  const currentCost = recipeCost(current, state.people);
  const slot = SLOTS.find(s => s.id === cell.slot)!.label.toLowerCase();

  useEffect(() => ref.current?.showModal(), []);

  const options = RECIPES.filter(r => r.slot === cell.slot && r.id !== current.id)
    .map(recipe => ({ recipe, cost: recipeCost(recipe, state.people) }))
    .sort((a, b) => a.cost - b.cost);

  return (
    <dialog
      ref={ref}
      className="dialog"
      onClose={onClose}
      onClick={e => e.target === ref.current && onClose()}
    >
      <header>
        <div>
          <h2>{current.name}</h2>
          <p>
            {DAYS[cell.day]}, {slot} · {brl(currentCost)}
          </p>
        </div>
        <button className="icon" onClick={onClose} aria-label="Fechar">
          <X size={18} />
        </button>
      </header>
      <a className="btn ghost wide" href={`#/receita/${current.id}`}>
        Ver receita
      </a>
      <h3>Trocar por</h3>
      <ul className="swap-list">
        {options.map(({ recipe, cost }) => (
          <li key={recipe.id}>
            <button
              onClick={() => {
                dispatch({ type: 'swap', ...cell, id: recipe.id });
                onClose();
              }}
            >
              <span>{recipe.emoji}</span>
              <b>{recipe.name}</b>
              <small>{recipe.minutes} min</small>
              <em data-less={cost <= currentCost}>
                {cost === currentCost
                  ? 'mesmo preço'
                  : `${cost < currentCost ? '-' : '+'} ${brl(Math.abs(cost - currentCost))}`}
              </em>
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
