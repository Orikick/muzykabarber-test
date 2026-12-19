import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import ServiceIcon from './ServiceIcon.jsx';
import { formatPrice, servicePath } from '../../data/services.js';
import './PriceList.css';

/** Прайс-лист: кожен рядок веде на сторінку послуги */
export default function PriceList({ items, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;

  return (
    <ol className="price-list">
      {items.map((service, index) => (
        <li key={service.slug}>
          <Link to={servicePath(service.slug)} className="price-list__row">
            <span className="price-list__num">{String(index + 1).padStart(2, '0')}/</span>
            <span className="price-list__icon">
              <ServiceIcon name={service.icon} />
            </span>
            <span className="price-list__info">
              <Heading className="price-list__title">{service.title}</Heading>
              <span className="price-list__desc">{service.shortDescription}</span>
            </span>
            {/* порожній span тримає сітку рядка, якщо тривалість не вказана */}
            <span className="price-list__duration">
              {service.duration && (
                <>
                  <Icon name="clock" size={15} />
                  {service.duration}
                </>
              )}
            </span>
            <span className="price-list__price">{formatPrice(service.priceFrom, true)}</span>
            <span className="price-list__arrow" aria-hidden="true">
              <Icon name="arrowUpRight" size={20} />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
