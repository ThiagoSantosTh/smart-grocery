import { ShoppingCart } from 'lucide-react';
import { Fragment, useState } from 'react';
import { PageHead } from '../components/PageHead';
import { SwapDialog, type Cell } from '../components/SwapDialog';
import { recipeById } from '../data/recipes';
import { brl, cx } from '../lib/format';
import { DAYS, dateOf, recipeCost, SLOTS, TODAY, weekCost } from '../lib/plan';
import { useStore } from '../store';

export function Menu() {
  const { state, dispatch } = useStore();
  const { people, budget, month } = state;
  const [week, setWeek] = useState(TODAY.week);
  const [cell, setCell] = useState<Cell | null>(null);

  const cost = weekCost(month[week], people);
  const goal = budget / 4;
  const isToday = (day: number) => week === TODAY.week && day === TODAY.day;

  return (
    <>
      <PageHead
        title="Cardápio de novembro"
        text={`${people} ${people === 1 ? 'pessoa' : 'pessoas'}, orçamento de ${brl(budget)}`}
      >
        <button
          className="btn"
          onClick={() => {
            dispatch({ type: 'reset-list' });
            location.hash = '#/lista';
          }}
        >
          <ShoppingCart size={17} /> Gerar lista da semana
        </button>
      </PageHead>

      <div className="menu-bar">
        <div className="seg">
          {month.map((_, i) => (
            <button key={i} aria-pressed={week === i} onClick={() => setWeek(i)}>
              Semana {i + 1}
            </button>
          ))}
        </div>
        <p>
          Custo da semana <b>{brl(cost)}</b>
        </p>
        <p>
          Meta <b>{brl(goal)}</b>
        </p>
        <span className={cx('badge', cost > goal && 'warm')}>
          {cost > goal ? `${brl(cost - goal)} acima da meta` : 'Dentro do orçamento'}
        </span>
      </div>

      <div className="menu card">
        <span />
        {DAYS.map((day, i) => (
          <div key={day} className={cx('menu-day', isToday(i) && 'today-col')}>
            <b>{day}</b>
            <small>{dateOf(week, i)}</small>
          </div>
        ))}
        {SLOTS.map(slot => (
          <Fragment key={slot.id}>
            <h2>{slot.label}</h2>
            {month[week][slot.id].map((id, day) => {
              const recipe = recipeById(id)!;
              return (
                <button
                  key={day}
                  className={cx('meal', isToday(day) && 'today-meal')}
                  data-day={`${DAYS[day]} ${dateOf(week, day)}`}
                  onClick={() => setCell({ week, slot: slot.id, day })}
                >
                  <b>{recipe.name}</b>
                  {recipe.tag && <em>{recipe.tag}</em>}
                  <small>{brl(recipeCost(recipe, people))}</small>
                </button>
              );
            })}
          </Fragment>
        ))}
      </div>
      <p className="note">Clique em uma refeição para ver a receita ou trocar por outra.</p>

      {cell && <SwapDialog cell={cell} onClose={() => setCell(null)} />}
    </>
  );
}
