import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { haircutPath } from '../../data/haircuts.js';
import './HaircutCard.css';

export default function HaircutCard({ haircut, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;

  return (
    <Link to={haircutPath(haircut.slug)} className="haircut-card">
      <img src={haircut.cover} alt={`Стрижка ${haircut.title.toLowerCase()}`} loading="lazy" width="674" height="920" />
      <span className="haircut-card__overlay">
        <Heading className="haircut-card__title">{haircut.title}</Heading>
        <span className="haircut-card__text">{haircut.shortDescription}</span>
        <span className="haircut-card__more">
          Детальніше <Icon name="arrowRight" size={16} />
        </span>
      </span>
    </Link>
  );
}
