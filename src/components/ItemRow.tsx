import { Check, X } from 'lucide-react';
import { brl, cx } from '../lib/format';
import { priceAt } from '../lib/plan';
import { useStore } from '../store';
import type { Item } from '../types';

export function ItemRow({ item, large }: { item: Item; large?: boolean }) {
  const { state, dispatch } = useStore();
  const done = state.checked.includes(item.id);
  return (
    <li className={cx('item', large && 'large', done && 'done')}>
      <label>
        <input
          type="checkbox"
          checked={done}
          onChange={() => dispatch({ type: 'toggle', id: item.id })}
        />
        <span className="box">{done && <Check size={large ? 18 : 13} strokeWidth={3} />}</span>
        <span className="item-name">{item.name}</span>
        <span className="item-qty">{item.qty}</span>
        <b>{item.price ? brl(priceAt(item, state.market)) : 'sem preço'}</b>
      </label>
      {!large && (
        <button
          className="item-remove"
          onClick={() => dispatch({ type: 'remove-item', id: item.id })}
          aria-label={`Tirar ${item.name} da lista`}
        >
          <X size={14} />
        </button>
      )}
    </li>
  );
}
