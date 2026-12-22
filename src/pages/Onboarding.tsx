import { ArrowRight, ChevronLeft, Minus, Plus } from 'lucide-react';
import { MARKETS } from '../data/list';
import { brl, cx } from '../lib/format';
import { weekCost } from '../lib/plan';
import { useStore } from '../store';

const MIN = 300;
const MAX = 3000;

export function Onboarding() {
  const { state, dispatch } = useStore();
  const { people, budget, market } = state;
  const month = state.month.reduce((sum, week) => sum + weekCost(week, people), 0);
  const fits = month <= budget;

  return (
    <div className="phone onboarding">
      <header className="phone-top">
        <button className="icon" onClick={() => history.back()} aria-label="Voltar">
          <ChevronLeft size={22} />
        </button>
      </header>
      <h1>Quem come em casa e quanto quer gastar?</h1>

      <section className="card">
        <h2>Pessoas no domicílio</h2>
        <div className="stepper">
          <button
            onClick={() => dispatch({ type: 'profile', people: people - 1 })}
            disabled={people <= 1}
            aria-label="Menos uma pessoa"
          >
            <Minus size={18} />
          </button>
          <output>{people}</output>
          <button
            onClick={() => dispatch({ type: 'profile', people: people + 1 })}
            disabled={people >= 10}
            aria-label="Mais uma pessoa"
          >
            <Plus size={18} />
          </button>
        </div>
      </section>

      <section className="card">
        <h2 id="budget">Orçamento mensal</h2>
        <output className="money">{brl(budget)}</output>
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={50}
          value={budget}
          onChange={e => dispatch({ type: 'profile', budget: +e.target.value })}
          style={{ '--p': `${((budget - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties}
          aria-labelledby="budget"
        />
        <p className={cx('hint', !fits && 'over')}>
          O cardápio atual para {people} {people === 1 ? 'pessoa' : 'pessoas'} custa {brl(month)}
          {fits ? '.' : ', acima do seu limite. O assistente pode montar uma semana mais barata.'}
        </p>
      </section>

      <section className="card">
        <h2>Mercado onde mais compra</h2>
        <div className="chips">
          {MARKETS.map(m => (
            <button
              key={m}
              aria-pressed={m === market}
              onClick={() => dispatch({ type: 'profile', market: m })}
            >
              {m}
            </button>
          ))}
        </div>
      </section>

      <footer className="phone-bottom">
        <a className="btn big wide" href="#/inicio">
          Continuar <ArrowRight size={18} />
        </a>
      </footer>
    </div>
  );
}
