import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { formatPrice } from '../../data/services.js';
import { site } from '../../data/site.js';
import './BookingCard.css';

export default function BookingCard({ price, priceFrom = true, duration, label = 'Вартість' }) {
  return (
    <aside className="booking-card">
      <span className="booking-card__label">{label}</span>
      {price != null && <span className="booking-card__price">{formatPrice(price, priceFrom)}</span>}
      {duration && (
        <span className="booking-card__meta">
          <Icon name="clock" size={16} /> Тривалість: {duration}
        </span>
      )}
      <Button href={site.bookingUrl} size="lg" className="booking-card__btn">
        Записатися онлайн
      </Button>
      <a href={site.phoneHref} className="booking-card__meta booking-card__phone">
        <Icon name="phone" size={16} /> {site.phone}
      </a>
    </aside>
  );
}
