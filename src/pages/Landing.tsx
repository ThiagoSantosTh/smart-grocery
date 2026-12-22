import { ArrowRight, Check } from 'lucide-react';
import { Logo } from '../components/Logo';
import { MARKETS } from '../data/list';
import { recipeById } from '../data/recipes';
import { brl } from '../lib/format';
import { compareMarkets, SLOTS, TODAY, weekCost } from '../lib/plan';
import { useStore } from '../store';

const STEPS = [
  {
    title: 'Conte como é a sua casa',
    text: 'Quantas pessoas comem, quanto dá para gastar no mês e onde você costuma comprar.',
  },
  {
    title: 'Receba o mês montado',
    text: 'Café, almoço e jantar com o custo de cada prato. Não gostou de um? Troca e o total se ajusta.',
  },
  {
    title: 'Compre sem voltar para casa',
    text: 'A lista sai por corredor, com o preço em quatro mercados, e vai marcando no celular.',
  },
];

export function Landing() {
  const { state } = useStore();
  const spent = state.month.reduce((sum, week) => sum + weekCost(week, state.people), 0);
  const percent = Math.round((spent / state.budget) * 100);
  const left = state.budget - spent;
  const best = compareMarkets(state.items)[0];

  return (
    <div className="landing">
      <header className="landing-nav">
        <Logo />
        <a href="#/inicio">Entrar</a>
        <a className="btn" href="#/comecar">
          Começar
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <h1>
            O mês inteiro de comida, <em>dentro do seu orçamento.</em>
          </h1>
          <p>
            Diga quanto quer gastar e quem come em casa. O Smart Grocery monta o cardápio, as
            receitas e a lista de compras com o preço estimado em cada mercado.
          </p>
          <div className="hero-actions">
            <a className="btn big" href="#/comecar">
              Montar meu cardápio <ArrowRight size={18} />
            </a>
            <a className="btn ghost big" href="#/cardapio">
              Ver um exemplo
            </a>
          </div>
        </div>
        <div className="hero-cards" aria-hidden="true">
          <div className="card budget-card">
            <h2>Orçamento de novembro</h2>
            <div
              className="ring"
              style={{ '--p': `${Math.min(100, percent)}%` } as React.CSSProperties}
            >
              <span>{percent}%</span>
            </div>
            <p>
              <b>{brl(spent)}</b> de {brl(state.budget)}
            </p>
            <span className="badge">
              {left >= 0 ? `Sobram ${brl(left)}` : `Passou ${brl(-left)}`}
            </span>
          </div>
          <div className="card today-card">
            <h2>Hoje, quarta</h2>
            {SLOTS.map(s => (
              <p key={s.id}>
                <small>{s.label}</small>
                <b>{recipeById(state.month[TODAY.week][s.id][TODAY.day])?.name}</b>
              </p>
            ))}
          </div>
          <div className="card list-card">
            <h2>Lista da semana</h2>
            {state.items.slice(0, 4).map(item => (
              <p key={item.id} data-done={state.checked.includes(item.id)}>
                <span className="box">
                  {state.checked.includes(item.id) && <Check size={12} strokeWidth={3} />}
                </span>
                {item.name}, {item.qty}
              </p>
            ))}
            <span className="badge warm">
              Mais barato no {best.market}: {brl(best.total)}
            </span>
          </div>
        </div>
      </section>

      <p className="markets">
        <span>Compara preços em</span>
        {MARKETS.map(m => (
          <b key={m}>{m}</b>
        ))}
      </p>

      <section className="how">
        <h2>Como funciona</h2>
        <ol>
          {STEPS.map(s => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
