import { useRef, useState } from 'react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { locations, site } from '../../data/site.js';
import './Contacts.css';

/** src для iframe Google Maps (працює без API-ключа) */
function getMapSrc(location) {
  if (location.mapEmbed) return location.mapEmbed;
  const query = encodeURIComponent(location.mapQuery || `${location.street}, ${location.city}`);
  return `https://maps.google.com/maps?q=${query}&z=16&hl=uk&output=embed`;
}

export default function Contacts() {
  const [activeId, setActiveId] = useState(locations[0]?.id);
  const mapRef = useRef(null);
  const activeLocation = locations.find((location) => location.id === activeId) ?? locations[0];

  const selectLocation = (id) => {
    setActiveId(id);
    // На мобільному мапа нижче списку — прокручуємо до неї, щоб було видно зміну
    if (window.matchMedia('(max-width: 860px)').matches) {
      mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="section section--alt contacts" id="contacts">
      <div className="container contacts__grid">
        <div>
          <SectionHeading
            eyebrow="Контакти"
            title="Чекаємо на вас"
            subtitle="Запишіться онлайн або за телефоном потрібної філії. Натисніть на адресу, щоб побачити її на мапі."
            align="left"
          />

          <ul className="contacts__locations">
            {locations.map((location) => {
              const isActive = location.id === activeLocation?.id;
              return (
                <li key={location.id} className={`contacts__location ${isActive ? 'is-active' : ''}`}>
                  <button
                    type="button"
                    className="contacts__location-btn"
                    onClick={() => selectLocation(location.id)}
                    aria-pressed={isActive}
                    aria-controls="contacts-map"
                  >
                    <Icon name="pin" size={22} />
                    <span>
                      <span className="contacts__label">м. {location.city}</span>
                      <span className="contacts__street">{location.street}</span>
                    </span>
                  </button>
                  <a href={location.phoneHref} className="contacts__phone">
                    {location.phone}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="contacts__hours">
            <Icon name="clock" size={22} />
            <div>
              <span className="contacts__label">Графік роботи</span>
              {site.workingHours.map((item) => (
                <span key={item.days} className="contacts__hours-row">
                  {item.days}: <strong>{item.hours}</strong>
                </span>
              ))}
            </div>
          </div>

          <Button href={site.bookingUrl} size="lg">
            Записатися онлайн
          </Button>
        </div>

        <div className="contacts__map" id="contacts-map" ref={mapRef}>
          {activeLocation ? (
            <iframe
              key={activeLocation.id}
              src={getMapSrc(activeLocation)}
              title={`${activeLocation.name} на мапі — ${activeLocation.street}, ${activeLocation.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <span>Тут буде мапа</span>
          )}
        </div>
      </div>
    </section>
  );
}
