import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import App from './App';
import { initTheme } from './theme';
import './boletify/tokens.css';
import './boletify/base.css';
import './styles.css';
import './pass.css';

// Boletify themes via data-theme: System (follows the OS, default), Light or Dark.
initTheme();

// Vercel Web Analytics counts page views (no cookies), in production builds only. Everything from
// `#` on is dropped before a view is sent: a shared link carries the whole pass.json there.
if (import.meta.env.PROD) {
  inject({ mode: 'production', beforeSend: (event) => ({ ...event, url: event.url.split('#')[0] }) });
}

// Dev only: `await __layoutAudit()` in the console stress-tests the pass layout, and
// `await __layoutCheck()` compares it with PassKit's own layout (tests/layout/apple-frames.json).
if (import.meta.env.DEV) {
  void import('./dev/layoutAudit');
  void import('./dev/layoutCheck');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
