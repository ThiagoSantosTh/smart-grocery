import { ArrowRight, Clock } from 'lucide-react';
import { useState } from 'react';
import { PageHead } from '../components/PageHead';
import { recipeById } from '../data/recipes';
import { brl, cx } from '../lib/format';
import { compareMarkets, recipeCost, SLOTS, TODAY, weekCost } from '../lib/plan';
import { useStore } from '../store';

const HISTORY: [string, number][] = [
  ['Dez', 40],
  ['Jan', 55],
  ['Fev', 61],
  ['Mar', 48],
  ['Abr', 73],
  ['Mai', 70],
  ['Jun', 82],
  ['Jul', 118],
  ['Ago', 96],
  ['Set', 134],
  ['Out', 141],
];

export function Home() {
  const { people, budget, month, items, checked } = useStore().state;
  const [range, setRange] = useState<6 | 12>(6);

  const spent = month.reduce((sum, week) => sum + weekCost(week, people), 0);
  const left = budget - spent;
  const bars = [...HISTORY, ['Nov', Math.max(0, Math.round(left))] as [string, number]].slice(
    -range,
  );
  const top = Math.max(...bars.map(([, v]) => v), 1);
  const markets = compareMarkets(items);
  const max = markets[markets.length - 1].total || 1;

  return (
    <>
      <PageHead title="Bom dia, Juliana" text="Quarta, 11 de novembro, semana 2 de 4 do cardápio" />

      <dl className="stats">
        <div>
          <dt>Orçamento do mês</dt>
          <dd>{brl(budget)}</dd>
          <small>definido no perfil</small>
        </div>
        <div>
          <dt>Gasto estimado</dt>
          <dd>{brl(spent)}</dd>
          <small>{Math.round((spent / budget) * 100)}% do orçamento</small>
        </div>
        <div>
          <dt>{left >= 0 ? 'Economia prevista' : 'Acima do orçamento'}</dt>
          <dd className={cx(left < 0 && 'over')}>{brl(Math.abs(left))}</dd>
          <small>outubro fechou em {brl(141)}</small>
        </div>
        <div>
          <dt>Itens comprados</dt>
          <dd>
            {checked.length} de {items.length}
          </dd>
          <small>lista da semana</small>
        </div>
      </dl>

      <div className="grid-home">
        <section className="card">
          <header className="card-head">
            <div>
              <h2>Economia por mês</h2>
              <p>Diferença entre orçamento e gasto estimado</p>
            </div>
            <div className="seg">
              {([6, 12] as const).map(n => (
                <button key={n} aria-pressed={range === n} onClick={() => setRange(n)}>
                  {n} meses
                </button>
              ))}
            </div>
          </header>
          <div className="bars">
            {bars.map(([name, value], i) => (
              <div key={name} className={cx(i === bars.length - 1 && 'now')}>
                <b>{range === 6 ? `R$ ${value}` : value}</b>
                <i style={{ height: `calc((100% - 52px) * ${value / top})` }} />
                <small>{name}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <header className="card-head">
            <div>
              <h2>Hoje no cardápio</h2>
              <p>
                {people} {people === 1 ? 'porção' : 'porções'}
              </p>
            </div>
            <a href="#/cardapio">Ver semana</a>
          </header>
          <ul className="today">
            {SLOTS.map(s => {
              const recipe = recipeById(month[TODAY.week][s.id][TODAY.day])!;
              return (
                <li key={s.id}>
                  <a href={`#/receita/${recipe.id}`}>
                    <small>{s.label}</small>
                    <span>
                      <b>{recipe.name}</b>
                      <i>
                        <Clock size={12} /> {recipe.minutes} min, {brl(recipeCost(recipe, people))}
                      </i>
                    </span>
                    <ArrowRight size={16} />
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card">
          <header className="card-head">
            <div>
              <h2>Onde comprar esta semana</h2>
              <p>Lista com {items.length} itens, preços de exemplo</p>
            </div>
            <a href="#/lista">Abrir lista</a>
          </header>
          <ul className="compare-bars">
            {markets.map(({ market, total }, i) => (
              <li key={market} className={cx(i === 0 && 'best')}>
                <span>{market}</span>
                <i>
                  <u style={{ width: `${(total / max) * 100}%` }} />
                </i>
                <b>{brl(total)}</b>
              </li>
            ))}
          </ul>
          <p className="note">
            Ir ao {markets[0].market} em vez do {markets[markets.length - 1].market} economiza{' '}
            <b>{brl(max - markets[0].total)}</b>.
          </p>
        </section>

        <section className="card ask">
          <h2>Semana apertada?</h2>
          <p>Diga o limite e o assistente troca os pratos mais caros até caber.</p>
          <a className="btn" href="#/assistente">
            Montar semana econômica
          </a>
        </section>
      </div>
    </>
  );
}
