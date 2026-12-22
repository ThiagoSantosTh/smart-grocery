import { useEffect, useState } from 'react';
import { Shell } from './components/Shell';
import { Assistant } from './pages/Assistant';
import { Home } from './pages/Home';
import { Landing } from './pages/Landing';
import { MarketMode } from './pages/MarketMode';
import { Menu } from './pages/Menu';
import { Onboarding } from './pages/Onboarding';
import { RecipePage } from './pages/RecipePage';
import { Recipes } from './pages/Recipes';
import { ShoppingList } from './pages/ShoppingList';
import { useStore } from './store';

const readRoute = () => location.hash.replace(/^#\/?/, '').split('/');

export function App() {
  const [[page, param], setRoute] = useState(readRoute);
  const { state } = useStore();

  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return (
    <>
      {render(page, param)}
      <div className="toast" role="status" data-open={!!state.toast}>
        {state.toast}
      </div>
    </>
  );
}

function render(page: string, param?: string) {
  switch (page) {
    case 'comecar':
      return <Onboarding />;
    case 'mercado':
      return <MarketMode />;
    case 'receita':
      return <RecipePage id={param ?? ''} />;
    case 'inicio':
      return (
        <Shell page={page}>
          <Home />
        </Shell>
      );
    case 'cardapio':
      return (
        <Shell page={page}>
          <Menu />
        </Shell>
      );
    case 'receitas':
      return (
        <Shell page={page}>
          <Recipes />
        </Shell>
      );
    case 'lista':
      return (
        <Shell page={page}>
          <ShoppingList />
        </Shell>
      );
    case 'assistente':
      return (
        <Shell page={page}>
          <Assistant />
        </Shell>
      );
    default:
      return <Landing />;
  }
}
