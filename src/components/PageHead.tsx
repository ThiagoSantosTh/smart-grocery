import type { ReactNode } from 'react';
import { Search } from './Search';

export function PageHead({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <header className="head">
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <div className="head-actions">
        <Search />
        {children}
      </div>
    </header>
  );
}
