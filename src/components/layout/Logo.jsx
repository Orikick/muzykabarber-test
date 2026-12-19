import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { site } from '../../data/site.js';
import './Logo.css';

export default function Logo({ onClick, size = 'md' }) {
  // Якщо файл логотипа ще не завантажено (npm run images) — показуємо текстовий варіант
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Link to="/" className={`logo logo--${size}`} onClick={onClick} aria-label={`${site.name} — на головну`}>
      {imageFailed ? (
        <>
          <span className="logo__mark">
            <Icon name="scissors" size={20} strokeWidth={2} />
          </span>
          <span className="logo__text">{site.shortName}</span>
        </>
      ) : (
        <img
          className="logo__image"
          src={site.logo}
          alt={site.name}
          width="80"
          height="98"
          onError={() => setImageFailed(true)}
        />
      )}
    </Link>
  );
}
