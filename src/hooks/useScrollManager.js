import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Позиція секції на сторінці без урахування анімації переходу:
 * поки <main> «підʼїжджає» знизу (translateY), getBoundingClientRect бреше на кілька пікселів.
 */
function getSectionTop(element) {
  const main = element.closest('main');
  const translateY = main ? new DOMMatrixReadOnly(getComputedStyle(main).transform).m42 : 0;
  const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return element.getBoundingClientRect().top + window.scrollY - translateY - scrollPadding;
}

/**
 * Керує прокруткою при навігації:
 *  - є #hash → плавно прокручує до секції з таким id
 *  - немає   → повертає на початок сторінки
 */
export default function useScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      // Невелика затримка, щоб секція встигла відрендеритись після переходу між сторінками
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.slice(1));
        if (element) window.scrollTo({ top: getSectionTop(element), behavior: 'smooth' });
      }, 50);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash, key]);
}
