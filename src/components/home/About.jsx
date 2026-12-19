import SectionHeading from '../ui/SectionHeading.jsx';
import Icon from '../ui/Icon.jsx';
import { features, site } from '../../data/site.js';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__intro">
          <div>
            <SectionHeading
              eyebrow="Про нас"
              title={`${site.name} — барбершоп у центрі Львова та у Винниках`}
              align="left"
            />
            <p className="about__lead">
              Ми зібрали команду, яку об’єднує любов до барберської справи. Чоловічі стрижки та догляд за
              бородою — наша щоденна робота, у якій цінуємо увагу до деталей і довіру клієнтів.
            </p>
            <p className="about__text">
              Накопичений досвід передаємо далі у власній школі{' '}
              <a href={site.schoolUrl} target="_blank" rel="noopener noreferrer">
                {site.schoolName}
              </a>
              . Тут навчаємо барберів з нуля та допомагаємо майстрам підвищувати кваліфікацію — через
              практику й роботу з реальними клієнтами.
            </p>
          </div>

          <figure className="about__photo">
            <img
              src={site.images.team}
              alt={`Команда ${site.name}`}
              loading="lazy"
              width="1280"
              height="853"
            />
          </figure>
        </div>

        <ul className="about__grid">
          {features.map((feature) => (
            <li key={feature.title} className="about__card">
              <span className="about__icon">
                <Icon name={feature.icon} size={26} />
              </span>
              <h3 className="about__title">{feature.title}</h3>
              <p className="about__card-text">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
