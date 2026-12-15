import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import './index.css';
import { initAnalytics } from './utils/analytics';

initAnalytics();

const rootEl = document.getElementById('root');
const appTree = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

if (rootEl && rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootEl, appTree);
} else if (rootEl) {
  ReactDOM.createRoot(rootEl).render(appTree);
}
