import { Plus, Printer, Send, ShoppingCart } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ItemRow } from '../components/ItemRow';
import { PageHead } from '../components/PageHead';
import { AISLES } from '../data/list';
import { brl } from '../lib/format';
import { compareMarkets, listTotal } from '../lib/plan';
import { useStore } from '../store';

export function ShoppingList() {
  const { state, dispatch } = useStore();
  const { items, checked, market, budget } = state;
  const [by, setBy] = useState<'aisle' | 'recipe'>('aisle');
  const [name, setName] = useState('');

  const groups = by === 'aisle' ? AISLES : [...new Set(items.map(i => i.recipe))];
  const markets = compareMarkets(items);
  const total = listTotal(items, market);
  const saving = markets[markets.length - 1].total - total;
  const limit = budget / 2;

  const message = [
    `Lista de compras (${market})`,
    ...items.filter(i => !checked.includes(i.id)).map(i => `- ${i.name}, ${i.qty}`),
  ].join('\n');

  const add = (e: FormEvent) => {
    e.preventDefault();
    const text = name.trim();
    if (!text) return;
    dispatch({
      type: 'add-item',
      item: {
        id: `extra-${Date.now()}`,
        name: text,
        qty: '1 un',
        aisle: 'Mercearia',
        price: 0,
        recipe: 'Uso geral',
      },
    });
    setName('');
  };

  return (
    <>
      <PageHead title="Lista da semana 2" text={`Gerada do cardápio, ${items.length} itens`}>
        <a
          className="btn ghost"
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
        >
          <Send size={16} /> WhatsApp
        </a>
        <button className="btn ghost" onClick={() => window.print()}>
          <Printer size={16} /> Imprimir
        </button>
        <a className="btn" href="#/mercado">
          <ShoppingCart size={17} /> Modo mercado
        </a>
      </PageHead>

      <div className="list-grid">
        <section className="card">
          <header className="card-head">
            <div className="seg">
              <button aria-pressed={by === 'aisle'} onClick={() => setBy('aisle')}>
                Por corredor
              </button>
              <button aria-pressed={by === 'recipe'} onClick={() => setBy('recipe')}>
                Por receita
              </button>
            </div>
            <div className="progress-line">
              <progress
                value={checked.length}
                max={items.length || 1}
                aria-label="Itens comprados"
              />
              {checked.length} de {items.length}
            </div>
          </header>
          {groups.map(group => {
            const inGroup = items.filter(i => i[by] === group);
            if (inGroup.length === 0) return null;
            return (
              <section key={group} className="group">
                <h2>
                  {group}{' '}
                  <small>
                    {inGroup.length} {inGroup.length === 1 ? 'item' : 'itens'}
                  </small>
                </h2>
                <ul>
                  {inGroup.map(item => (
                    <ItemRow key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            );
          })}
          <form className="add-item" onSubmit={add}>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Adicionar item"
              aria-label="Adicionar item"
            />
            <button className="btn ghost" aria-label="Adicionar">
              <Plus size={17} />
            </button>
          </form>
        </section>

        <aside>
          <section className="card">
            <h2>Comparar mercados</h2>
            <div className="market-options" role="radiogroup" aria-label="Mercado">
              {markets.map(m => (
                <button
                  key={m.market}
                  role="radio"
                  aria-checked={m.market === market}
                  onClick={() => dispatch({ type: 'profile', market: m.market })}
                >
                  <i />
                  {m.market}
                  <b>{brl(m.total)}</b>
                </button>
              ))}
            </div>
            {saving > 0 && (
              <p className="note good">
                No {market} você gasta {brl(saving)} a menos que no mais caro.
              </p>
            )}
          </section>
          <section className="card total">
            <h2>Total estimado</h2>
            <output>{brl(total)}</output>
            <progress value={Math.min(total, limit)} max={limit} aria-label="Uso do limite" />
            <p>
              {Math.round((total / limit) * 100)}% do limite desta compra, {brl(limit)}. Inclui
              pacotes grandes, que duram mais de uma semana.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
