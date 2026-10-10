import React from 'react';
import ReactDOM from 'react-dom/client';
import { PocketGrowProvider } from './store/usePocketGrowStore';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <PocketGrowProvider>
      <App />
    </PocketGrowProvider>
  </React.StrictMode>
);
