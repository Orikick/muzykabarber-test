// Точка входу в браузері.
// Якщо HTML уже згенерований (prerender) — «оживляємо» його (hydrate),
// інакше (режим npm run dev) — рендеримо з нуля.
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
// Шрифти з самого сайту (без запиту до Google Fonts). Браузер завантажує лише потрібні
// набори символів (кирилиця/латиниця), font-display: swap — текст видно одразу.
import '@fontsource-variable/oswald';
import '@fontsource-variable/manrope';
import './styles/global.css';

const container = document.getElementById('root');

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
