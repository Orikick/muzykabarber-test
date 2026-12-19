import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from '../ui/Icon.jsx';
import { locations, navLinks, site } from '../../data/site.js';
import { services, servicePath } from '../../data/services.js';
import { haircuts, haircutPath } from '../../data/haircuts.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo size="lg" />
          <p className="footer__tagline">{site.tagline}</p>
          <div className="footer__socials">
            {site.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <Icon name={social.icon} size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="footer__title">Послуги</h2>
          <ul className="footer__list">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link to={servicePath(service.slug)}>{service.title}</Link>
              </li>
            ))}
            <li>
              <Link to="/posluhy/">Усі послуги та ціни</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">Стрижки</h2>
          <ul className="footer__list">
            {haircuts.map((haircut) => (
              <li key={haircut.slug}>
                <Link to={haircutPath(haircut.slug)}>{haircut.title}</Link>
              </li>
            ))}
          </ul>

          <h2 className="footer__title footer__title--spaced">Меню</h2>
          <ul className="footer__list">
            {navLinks
              .filter((link) => link.to.startsWith('/#'))
              .map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            <li>
              <a href={site.schoolUrl} target="_blank" rel="noopener noreferrer">
                Навчання ({site.schoolName})
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">Контакти</h2>
          <ul className="footer__list footer__list--contacts">
            {locations.map((location) => (
              <li key={location.id}>
                <span>
                  м. {location.city}, {location.street}
                </span>
                <a href={location.phoneHref}>{location.phone}</a>
              </li>
            ))}
            {site.workingHours.map((item) => (
              <li key={item.days}>
                {item.days}: {item.hours}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>
          © {site.foundedYear}–{new Date().getFullYear()} {site.name}. Усі права захищені.
        </span>
      </div>
    </footer>
  );
}
