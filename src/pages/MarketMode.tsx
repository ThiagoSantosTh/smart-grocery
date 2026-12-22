import { ChevronLeft, Store } from 'lucide-react';
import { ItemRow } from '../components/ItemRow';
import { AISLES } from '../data/list';
import { brl } from '../lib/format';
import { listTotal } from '../lib/plan';
import { useStore } from '../store';

export function MarketMode() {
  const { items, checked, market } = useStore().state;
  const inCart = items.filter(i => checked.includes(i.id));
  const finished = items.length > 0 && inCart.length === items.length;

  return (
    <div className="phone market">
      <header>
        <div className="phone-top">
          <a className="icon" href="#/lista" aria-label="Voltar para a lista">
            <ChevronLeft size={22} />
          </a>
          <h1>Modo mercado</h1>
        </div>
        <span className="place">
          <Store size={15} /> {market}
        </span>
        <p>
          <span>
            <b>{inCart.length}</b> de {items.length} itens
          </span>
          <span>{brl(listTotal(inCart, market))} no carrinho</span>
        </p>
        <progress value={inCart.length} max={items.length || 1} aria-label="Itens no carrinho" />
      </header>
      {finished && <p className="finished">Tudo no carrinho. Boa compra!</p>}
      {AISLES.map(aisle => {
        const inAisle = items.filter(i => i.aisle === aisle);
        if (inAisle.length === 0) return null;
        return (
          <section key={aisle}>
            <h2>{aisle}</h2>
            <ul>
              {inAisle.map(item => (
                <ItemRow key={item.id} item={item} large />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
