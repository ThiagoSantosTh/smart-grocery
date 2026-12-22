import { ChefHat } from 'lucide-react';

export function Logo() {
  return (
    <a className="logo" href="#/">
      <span className="logo-mark">
        <ChefHat size={17} />
      </span>
      Smart Grocery
    </a>
  );
}
