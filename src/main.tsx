import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { resolveRouteFromLocation } from './utils/routes';

const rootEl = document.getElementById('root')!;
const initialRoute = resolveRouteFromLocation(window.location.pathname, window.location.hash).page;

if (rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <App initialPage={initialRoute} />
    </React.StrictMode>
  );
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App initialPage={initialRoute} />
    </React.StrictMode>
  );
}

