import { Search as SearchIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RECIPES } from '../data/recipes';
import { normalize } from '../lib/format';
import { useStore } from '../store';

export function Search() {
  const { items } = useStore().state;
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const q = normalize(query.trim());
  const results = q
    ? [
        ...RECIPES.filter(r => normalize(r.name).includes(q)).map(r => ({
          key: r.id,
          href: `#/receita/${r.id}`,
          name: r.name,
          kind: 'Receita',
        })),
        ...items
          .filter(i => normalize(i.name).includes(q))
          .map(i => ({
            key: `item-${i.id}`,
            href: '#/lista',
            name: i.name,
            kind: i.aisle as string,
          })),
      ].slice(0, 7)
    : [];

  return (
    <div className="search">
      <SearchIcon size={16} />
      <input
        ref={input}
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Escape') setQuery('');
          if (e.key === 'Enter' && results[0]) location.hash = results[0].href;
        }}
        placeholder="Buscar receita ou item"
        aria-label="Buscar receita ou item"
      />
      <kbd>Ctrl K</kbd>
      {q && (
        <ul className="search-results">
          {results.map(r => (
            <li key={r.key}>
              <a href={r.href} onClick={() => setQuery('')}>
                {r.name} <small>{r.kind}</small>
              </a>
            </li>
          ))}
          {results.length === 0 && <li className="none">Nada com “{query}”.</li>}
        </ul>
      )}
    </div>
  );
}
