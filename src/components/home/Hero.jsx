import { useEffect, useState } from 'react';
import Button from '../ui/Button.jsx';
import { site } from '../../data/site.js';
import './Hero.css';

// Відео вертикальне (9:16). На широких екранах воно стоїть на фоні праворуч на всю висоту
// з розмитими краями, а позаду — та сама картинка, розмита на весь екран.
// На телефонах і планшетах відео просто заповнює весь фон.
const DESKTOP_QUERY = '(min-width: 961px)';

export default function Hero() {
  // Відео додаємо лише в браузері: для Google важливий текст, а не фон
  const [showVideo, setShowVideo] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // На повільному інтернеті або в режимі економії трафіку — лише кадр з відео
    const connection = navigator.connection;
    const slowConnection = connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
    if (site.images.heroVideo && !reduceMotion && !slowConnection) setShowVideo(true);

    const media = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const videoProps = {
    src: isDesktop ? site.images.heroVideo : site.images.heroVideoMobile || site.images.heroVideo,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    onError: () => setShowVideo(false),
  };

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src={site.images.hero} alt="" className="hero__bg-image" fetchPriority="high" />
        {showVideo && isDesktop && <video className="hero__video hero__video--fill" {...videoProps} />}
        {showVideo && <video className="hero__video hero__video--main" poster={site.images.hero} {...videoProps} />}
      </div>

      <div className="container hero__inner">
        <h1 className="hero__title">
          Чоловічі стрижки <br />
          та <span className="text-gold">бороди</span> у Львові
        </h1>

        <p className="hero__text">
          {site.name} — барбершоп у місті Львів, у якому ви залишитесь задоволені якістю наших послуг та
          результатом.
        </p>

        <div className="hero__actions">
          <Button href={site.bookingUrl} size="lg">
            Записатися онлайн
          </Button>
          <Button to="/posluhy/" variant="outline" size="lg">
            Послуги та ціни
          </Button>
        </div>

        <ul className="hero__stats">
          {site.stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
