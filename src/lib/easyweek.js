// Віджет онлайн-запису EasyWeek (спливаюче вікно поверх сайту).
// Скрипт підвантажується лише в браузері, коли сторінка вже готова, — щоб не гальмувати сайт.
//
// Будь-яке посилання на widget.easyweek.io або елемент з класом .js-booking
// відкриває віджет замість переходу на сторінку EasyWeek.
// Якщо скрипт не завантажився — посилання просто відкриє EasyWeek у новій вкладці.

const SCRIPT_URL = 'https://widget.easyweek.io/widget.js';
export const BOOKING_TRIGGER = '.js-booking, a[href^="https://widget.easyweek.io"]';

let scriptPromise = null;

function loadScript() {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

export function initEasyWeek(url) {
  if (typeof window === 'undefined' || window.__easyWeekWidget) return;

  loadScript()
    .then(() => {
      if (window.__easyWeekWidget || !window.EasyWeekWidget) return;
      // Без опції button віджет не додає власну кнопку — у нас є своя (FloatingActions)
      window.__easyWeekWidget = new window.EasyWeekWidget({ url, trigger: BOOKING_TRIGGER });
    })
    .catch(() => {
      scriptPromise = null; // спробуємо ще раз при наступному виклику
    });
}
