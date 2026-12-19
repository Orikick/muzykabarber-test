import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { navLinks, site } from '../../data/site.js';
import './Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Фон хедера з'являється після прокрутки
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Закриваємо мобільне меню при переході
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Блокуємо прокрутку сторінки, коли меню відкрите
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`header ${isScrolled ? 'header--scrolled' : ''} ${isMenuOpen ? 'header--open' : ''}`}
    >
      <div className="container header__inner">
        <Logo onClick={closeMenu} />

        <nav className="header__nav" aria-label="Головна навігація">
          <ul className="header__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="header__link" onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <a href={site.phoneHref} className="header__phone">
            <Icon name="phone" size={16} />
            {site.phone}
          </a>

          <Button href={site.bookingUrl} size="sm" onClick={closeMenu}>
            Записатися
          </Button>
        </nav>

        <button
          className="header__burger"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} size={26} />
        </button>
      </div>
    </header>
  );
}
