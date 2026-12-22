import { useState } from 'react';
import { PageHead } from '../components/PageHead';
import { RECIPES } from '../data/recipes';
import { brl } from '../lib/format';
import { recipeCost, SLOTS } from '../lib/plan';
import { useStore } from '../store';
import type { Slot } from '../types';

export function Recipes() {
  const { people } = useStore().state;
  const [slot, setSlot] = useState<Slot | 'todas'>('todas');
  const [cheap, setCheap] = useState(false);

  const recipes = RECIPES.filter(r => slot === 'todas' || r.slot === slot);
  if (cheap) recipes.sort((a, b) => recipeCost(a, people) - recipeCost(b, people));

  return (
    <>
      <PageHead
        title="Receitas"
        text={`Custo para ${people} ${people === 1 ? 'pessoa' : 'pessoas'}`}
      />
      <div className="menu-bar">
        <div className="seg">
          {[{ id: 'todas' as const, label: 'Todas' }, ...SLOTS].map(s => (
            <button key={s.id} aria-pressed={slot === s.id} onClick={() => setSlot(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={cheap} onChange={e => setCheap(e.target.checked)} /> Mais
          baratas primeiro
        </label>
      </div>
      <ul className="recipes">
        {recipes.map(r => (
          <li key={r.id}>
            <a className="card" href={`#/receita/${r.id}`}>
              <span className="plate">{r.emoji}</span>
              <b>{r.name}</b>
              <small>
                {r.minutes} min, {brl(recipeCost(r, people))}
              </small>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
