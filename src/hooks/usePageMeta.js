import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMeta } from '../seo/meta.js';

function setMeta(selector, attribute, value) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

/**
 * Оновлює <title>, description, canonical та og-теги при переході між сторінками.
 * Початковий HTML уже містить ці теги завдяки prerender — тут лише синхронізація в браузері.
 */
export default function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', meta.canonical);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', meta.canonical);
    setMeta('meta[property="og:image"]', 'content', meta.image);
  }, [pathname]);
}
