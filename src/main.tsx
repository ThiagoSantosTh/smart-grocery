import '@fontsource-variable/fraunces';
import '@fontsource-variable/plus-jakarta-sans';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { StoreProvider } from './store';
import './styles/base.css';
import './styles/pages.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </React.StrictMode>,
);
