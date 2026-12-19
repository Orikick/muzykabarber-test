import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { site } from '../../data/site.js';
import './Certificate.css';

export default function Certificate() {
  return (
    <section className="section certificate" id="certificate">
      <div className="container certificate__inner">
        <div className="certificate__content">
          <span className="certificate__eyebrow">Сертифікат на стрижку</span>
          <h2 className="certificate__title">
            Ідеальний подарунок для чоловіка — <span className="text-gold">існує</span>
          </h2>
          <p className="certificate__text">
            Вам не потрібно довго ламати голову і займатися пошуком подарунка. Сертифікат можна придбати на
            всі послуги — чоловічу і дитячу стрижку, стрижку бороди.
          </p>
          <p className="certificate__note">Вартість сертифіката відповідає вартості послуги в барбершопі.</p>
          <Button href={site.certificateUrl} size="lg">
            Придбати сертифікат
          </Button>
        </div>

        <div className="certificate__card" aria-hidden="true">
          <Icon name="gift" size={40} />
          <span className="certificate__card-label">Подарунковий сертифікат</span>
          <span className="certificate__card-name">{site.name}</span>
          <span className="certificate__card-sub">на будь-яку послугу</span>
        </div>
      </div>
    </section>
  );
}
