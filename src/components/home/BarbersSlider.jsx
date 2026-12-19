import { useCallback, useEffect, useRef, useState } from 'react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';
import BarberCard from './BarberCard.jsx';
import Button from '../ui/Button.jsx';
import { barbers } from '../../data/barbers.js';
import { site } from '../../data/site.js';
import './BarbersSlider.css';

const AUTOPLAY_DELAY = 5000; // мс; 0 — вимкнути автопрокрутку

/**
 * Слайдер барберів без зовнішніх бібліотек:
 * нативний scroll-snap (свайп на мобільних), стрілки, крапки, автопрокрутка.
 * Кількість карток на екрані задається в BarbersSlider.css (--per-view).
 */
export default function BarbersSlider() {
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  // Ширина одного кроку = ширина слайда + gap
  const getStep = useCallback(() => {
    const track = trackRef.current;
    const slide = track?.firstElementChild;
    if (!track || !slide) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide.getBoundingClientRect().width + gap;
  }, []);

  const updateState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStep();
    const max = Math.max(0, Math.ceil((track.scrollWidth - track.clientWidth - 2) / step));
    setMaxIndex(max);
    setActiveIndex(Math.min(max, Math.round(track.scrollLeft / step)));
  }, [getStep]);

  const scrollToIndex = useCallback(
    (index) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({ left: index * getStep(), behavior: 'smooth' });
    },
    [getStep],
  );

  const goPrev = () => scrollToIndex(activeIndex <= 0 ? maxIndex : activeIndex - 1);
  const goNext = useCallback(() => {
    scrollToIndex(activeIndex >= maxIndex ? 0 : activeIndex + 1);
  }, [activeIndex, maxIndex, scrollToIndex]);

  // Слідкуємо за прокруткою та зміною розміру
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateState);
    };

    updateState();
    track.addEventListener('scroll', onScroll, { passive: true });
    const observer = new ResizeObserver(updateState);
    observer.observe(track);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [updateState]);

  // Автопрокрутка (пауза при наведенні / фокусі / дотику)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!AUTOPLAY_DELAY || reduceMotion || maxIndex === 0) return undefined;

    const timer = setInterval(() => {
      if (!isPausedRef.current) goNext();
    }, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [goNext, maxIndex]);

  const pause = () => {
    isPausedRef.current = true;
  };
  const resume = () => {
    isPausedRef.current = false;
  };

  return (
    <section className="section section--alt barbers" id="barbers">
      <div className="container">
        <div className="barbers__head">
          <SectionHeading
            eyebrow="Команда"
            title="Наші барбери"
            subtitle="Засновник, прайм та топ барбери — оберіть майстра під час онлайн-запису."
            align="left"
          />

          {maxIndex > 0 && (
            <div className="barbers__arrows">
              <button className="barbers__arrow" onClick={goPrev} aria-label="Попередній барбер">
                <Icon name="arrowLeft" size={22} />
              </button>
              <button className="barbers__arrow" onClick={goNext} aria-label="Наступний барбер">
                <Icon name="arrowRight" size={22} />
              </button>
            </div>
          )}
        </div>

        <div
          className="barbers__viewport"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          onTouchStart={pause}
          onTouchEnd={resume}
        >
          <ul className="barbers__track" ref={trackRef} aria-label="Барбери" tabIndex={0}>
            {barbers.map((barber) => (
              <li key={barber.id} className="barbers__slide">
                <BarberCard barber={barber} />
              </li>
            ))}
          </ul>
        </div>

        {maxIndex > 0 && (
          <div className="barbers__dots" role="tablist" aria-label="Навігація слайдера">
            {Array.from({ length: maxIndex + 1 }, (_, index) => (
              <button
                key={index}
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Слайд ${index + 1}`}
                className={`barbers__dot ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => scrollToIndex(index)}
              />
            ))}
          </div>
        )}

        <div className="barbers__cta">
          <Button href={site.bookingUrl}>Записатися до барбера</Button>
        </div>
      </div>
    </section>
  );
}
