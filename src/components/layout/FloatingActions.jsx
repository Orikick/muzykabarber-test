import { useEffect } from 'react';
import Icon from '../ui/Icon.jsx';
import { site } from '../../data/site.js';
import { initEasyWeek } from '../../lib/easyweek.js';
import './FloatingActions.css';

/** Фіксовані кнопки: зліва внизу — дзвінок, справа внизу — онлайн-запис (EasyWeek) */
export default function FloatingActions() {
  useEffect(() => {
    // Підвантажуємо віджет, коли браузер вільний (або через 2 с)
    const start = () => initEasyWeek(site.bookingUrl);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(start, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <a href={site.phoneHref} className="fab fab--left" aria-label={`Зателефонувати: ${site.phone}`}>
        <Icon name="phone" size={45} strokeWidth={2} />
      </a>

      <a
        href={site.bookingUrl}
        className="fab fab--right fab--pulse js-booking"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Записатися онлайн"
      >
        <Icon name="calendar" size={54} strokeWidth={1.7} />
      </a>
    </>
  );
}
