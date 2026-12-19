// Точка входу для prerender (виконується в Node під час npm run build).
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { getPageMeta, getPrerenderRoutes, renderHeadTags } from './seo/meta.js';
export { site } from './data/site.js';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
