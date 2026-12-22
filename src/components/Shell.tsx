import {
  CalendarDays,
  Home,
  MessageSquare,
  NotebookText,
  ShoppingCart,
  SlidersHorizontal,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from '../lib/format';
import { useStore } from '../store';
import { Logo } from './Logo';

const NAV = [
  { id: 'inicio', label: 'Início', short: 'Início', icon: Home },
  { id: 'cardapio', label: 'Cardápio do mês', short: 'Cardápio', icon: CalendarDays },
  { id: 'receitas', label: 'Receitas', short: 'Receitas', icon: NotebookText },
  { id: 'lista', label: 'Lista de compras', short: 'Lista', icon: ShoppingCart },
  { id: 'assistente', label: 'Assistente', short: 'Assistente', icon: MessageSquare },
];

export function Shell({ page, children }: { page: string; children: ReactNode }) {
  const { people } = useStore().state;
  return (
    <div className="shell">
      <aside className="side">
        <Logo />
        <nav aria-label="Principal">
          {NAV.map(({ id, label, short, icon: Icon }) => (
            <a
              key={id}
              href={`#/${id}`}
              className={cx(page === id && 'on')}
              aria-current={page === id ? 'page' : undefined}
            >
              <Icon size={18} />
              <span className="long">{label}</span>
              <span className="short">{short}</span>
            </a>
          ))}
        </nav>
        <div className="who">
          <span className="avatar">J</span>
          <span>
            <b>Juliana Reis</b>
            <small>
              Família · {people} {people === 1 ? 'pessoa' : 'pessoas'}
            </small>
          </span>
          <a href="#/comecar" aria-label="Ajustar perfil">
            <SlidersHorizontal size={17} />
          </a>
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
