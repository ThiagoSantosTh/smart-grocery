import { ChevronLeft, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { recipeById } from '../data/recipes';
import { brl } from '../lib/format';
import { ingredientsOf, recipeCost } from '../lib/plan';
import { useStore } from '../store';

const TABS = ['Ingredientes', 'Preparo', 'Custo'] as const;

export function RecipePage({ id }: { id: string }) {
  const { state, dispatch } = useStore();
  const { people } = state;
  const recipe = recipeById(id);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Ingredientes');
  const [versionName, setVersionName] = useState('Recomendada');

  if (!recipe) {
    return (
      <div className="phone missing">
        <h1>Receita não encontrada</h1>
        <a className="btn" href="#/receitas">
          Ver todas as receitas
        </a>
      </div>
    );
  }

  const version = recipe.versions?.find(v => v.name === versionName);
  const ingredients = ingredientsOf(recipe, version);
  const total = recipeCost(recipe, people, version);
  const share = (price: number) => (price * people) / 4;

  const addMissing = () => {
    const names = new Set(state.items.map(i => i.name));
    const missing = ingredients.filter(([name]) => !names.has(name));
    missing.forEach(([name, qty, price]) =>
      dispatch({
        type: 'add-item',
        item: {
          id: `${recipe.id}-${name}`,
          name,
          qty,
          price: share(price),
          aisle: 'Mercearia',
          recipe: recipe.name,
        },
      }),
    );
    dispatch({
      type: 'toast',
      text: missing.length
        ? `${missing.length} ${missing.length === 1 ? 'item entrou' : 'itens entraram'} na lista`
        : 'Tudo isso já está na lista',
    });
  };

  return (
    <div className="phone recipe">
      <div className="recipe-photo">
        <button className="icon" onClick={() => history.back()} aria-label="Voltar">
          <ChevronLeft size={22} />
        </button>
        <span>{recipe.emoji}</span>
      </div>
      <div className="recipe-body">
        <p className="kicker">
          {people} {people === 1 ? 'porção' : 'porções'}, {recipe.minutes} min
        </p>
        <h1>{recipe.name}</h1>

        {recipe.versions && (
          <>
            <div className="versions">
              {recipe.versions.map(v => (
                <button
                  key={v.name}
                  aria-pressed={v.name === versionName}
                  onClick={() => setVersionName(v.name)}
                >
                  <small>{v.name}</small>
                  <b>{brl(recipeCost(recipe, people, v))}</b>
                </button>
              ))}
            </div>
            <p className="tip">{version?.note}</p>
          </>
        )}

        <div className="tabs" role="tablist">
          {TABS.map(t => (
            <button key={t} role="tab" aria-selected={t === tab} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'Ingredientes' && (
          <ul className="ingredients">
            {ingredients.map(([name, qty, price]) => (
              <li key={name}>
                <span>{name}</span>
                <small>{qty}</small>
                <b>{brl(share(price))}</b>
              </li>
            ))}
            {people !== 4 && (
              <li className="hint">Quantidades para 4 porções; o preço já considera {people}.</li>
            )}
          </ul>
        )}
        {tab === 'Preparo' && (
          <ol className="steps">
            {recipe.steps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {tab === 'Custo' && (
          <dl className="cost">
            <dt>Total</dt>
            <dd>{brl(total)}</dd>
            <dt>Por pessoa</dt>
            <dd>{brl(total / people)}</dd>
            <dt>Parte do orçamento do mês</dt>
            <dd>{((total / state.budget) * 100).toFixed(1).replace('.', ',')}%</dd>
          </dl>
        )}
      </div>
      <footer className="phone-bottom">
        <a className="btn ghost big" href="#/cardapio">
          Cardápio
        </a>
        <button className="btn big" onClick={addMissing}>
          <ShoppingCart size={18} /> Pôr na lista
        </button>
      </footer>
    </div>
  );
}
