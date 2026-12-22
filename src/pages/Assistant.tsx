import { CalendarDays, Send, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PageHead } from '../components/PageHead';
import { recipeById } from '../data/recipes';
import { brl } from '../lib/format';
import { DAYS, planWeek, TODAY } from '../lib/plan';
import { useStore } from '../store';
import type { Slot } from '../types';

type Meals = 'Só almoço e jantar' | 'Café, almoço e jantar';
type Repeat = 'Sim, até 2 vezes' | 'Prefiro variar';

const MEALS: Record<Meals, Slot[]> = {
  'Só almoço e jantar': ['almoco', 'jantar'],
  'Café, almoço e jantar': ['cafe', 'almoco', 'jantar'],
};
const REPEATS: Repeat[] = ['Sim, até 2 vezes', 'Prefiro variar'];

type Turn = { id: number; text: string; limit: number | null };

/** Entende só o valor do pedido ("até R$ 250"). O resto da conversa é por escolha. */
const readLimit = (text: string) => {
  const match = text.match(/(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{2}))?/);
  return match ? Number(`${match[1].replace(/\./g, '')}.${match[2] ?? 0}`) : null;
};

export function Assistant() {
  const [turns, setTurns] = useState<Turn[]>([
    { id: 1, text: 'Quero um cardápio para esta semana gastando no máximo R$ 250.', limit: 250 },
  ]);
  const [text, setText] = useState('');

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTurns(t => [...t, { id: Date.now(), text: text.trim(), limit: readLimit(text) }]);
    setText('');
  };

  return (
    <>
      <PageHead title="Assistente" text="Diga quanto quer gastar e ele monta a semana" />
      <div className="chat card">
        <div className="turns" aria-live="polite">
          {turns.map(turn => (
            <article key={turn.id}>
              <p className="mine">{turn.text}</p>
              {turn.limit ? (
                <Answer limit={turn.limit} />
              ) : (
                <div className="bubble">
                  <p>Me diga um valor para a semana. Por exemplo: “até R$ 280”.</p>
                </div>
              )}
            </article>
          ))}
        </div>
        <form onSubmit={send}>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Ex.: semana com até R$ 280"
            aria-label="Mensagem"
          />
          <button className="btn" aria-label="Enviar">
            <Send size={18} />
          </button>
        </form>
      </div>
    </>
  );
}

function Answer({ limit }: { limit: number }) {
  const { state, dispatch } = useStore();
  const [meals, setMeals] = useState<Meals>('Café, almoço e jantar');
  const [repeat, setRepeat] = useState<Repeat>('Sim, até 2 vezes');
  const plan = planWeek({
    limit,
    people: state.people,
    slots: MEALS[meals],
    repeat: repeat === REPEATS[0],
  });

  return (
    <>
      <div className="bubble">
        <p>Duas perguntas rápidas para acertar:</p>
        <h3>Quais refeições serão em casa?</h3>
        <div className="chips">
          {(Object.keys(MEALS) as Meals[]).map(m => (
            <button key={m} aria-pressed={m === meals} onClick={() => setMeals(m)}>
              {m}
            </button>
          ))}
        </div>
        <h3>Vale repetir pratos para economizar?</h3>
        <div className="chips">
          {REPEATS.map(r => (
            <button key={r} aria-pressed={r === repeat} onClick={() => setRepeat(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="plan">
        <header>
          <Sparkles size={18} />
          <h3>{plan.fits ? 'Semana econômica' : 'O mais perto que consegui'}</h3>
          <span className={plan.fits ? 'badge' : 'badge warm'}>{brl(plan.total)}</span>
        </header>
        {!plan.fits && (
          <p>
            Com as receitas de hoje, não dá para chegar em {brl(limit)} para {state.people}{' '}
            {state.people === 1 ? 'pessoa' : 'pessoas'}.{' '}
            {repeat === REPEATS[1] ? 'Repetir pratos ajuda.' : ''}
          </p>
        )}
        <ul>
          {DAYS.map((day, i) => (
            <li key={day}>
              <b>{day}</b>
              <span>
                {recipeById(plan.week.almoco[i])?.name}
                <small>{recipeById(plan.week.jantar[i])?.name}</small>
              </span>
            </li>
          ))}
        </ul>
        <button
          className="btn"
          onClick={() => {
            dispatch({ type: 'save-week', week: TODAY.week, plan: plan.week });
            location.hash = '#/cardapio';
          }}
        >
          <CalendarDays size={17} /> Salvar no cardápio
        </button>
      </div>
    </>
  );
}
