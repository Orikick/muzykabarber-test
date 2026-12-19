import { useParams } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import RichText from '../components/ui/RichText.jsx';
import PageHero from '../components/page/PageHero.jsx';
import BookingCard from '../components/page/BookingCard.jsx';
import Faq from '../components/page/Faq.jsx';
import MediaGallery from '../components/service/MediaGallery.jsx';
import PriceList from '../components/services/PriceList.jsx';
import HaircutsGrid from '../components/haircuts/HaircutsGrid.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { services, getServiceBySlug, formatPrice, servicePath } from '../data/services.js';
import { haircuts } from '../data/haircuts.js';
import '../components/page/Detail.css';

export default function ServicePage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const relatedHaircuts = haircuts.filter((h) => service.relatedHaircuts?.includes(h.slug));
  const otherServices = services.filter((item) => item.slug !== service.slug).slice(0, 4);

  return (
    <article>
      <PageHero
        breadcrumbs={[
          { name: 'Головна', path: '/' },
          { name: 'Послуги', path: '/posluhy/' },
          { name: service.title, path: servicePath(service.slug) },
        ]}
        title={service.h1}
        lead={service.shortDescription}
        image={service.image}
        imageRound
      >
        <div className="detail__meta">
          <span className="detail__price">{formatPrice(service.priceFrom, true)}</span>
          {service.duration && (
            <span className="detail__duration">
              <Icon name="clock" size={18} />
              {service.duration}
            </span>
          )}
        </div>
      </PageHero>

      <section className="section">
        <div className="container detail__layout">
          <div className="detail__body">
            <h2 className="detail__subtitle">Про послугу</h2>
            {service.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>
                <RichText text={paragraph} />
              </p>
            ))}

            {service.includes?.length > 0 && (
              <>
                <h2 className="detail__subtitle detail__subtitle--spaced">Що входить</h2>
                <ul className="detail__checklist">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {service.prices?.length > 0 && (
              <>
                <h2 className="detail__subtitle detail__subtitle--spaced">Ціни</h2>
                <table className="detail__prices">
                  <tbody>
                    {service.prices.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td>{formatPrice(row.price, row.from)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            <Faq items={service.faq} />
          </div>

          <BookingCard price={service.priceFrom} duration={service.duration} />
        </div>
      </section>

      {service.media?.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <SectionHeading eyebrow="Галерея" title="Фото робіт" align="left" />
            <MediaGallery media={service.media} />
          </div>
        </section>
      )}

      {relatedHaircuts.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Стилі" title="Популярні стрижки" align="left" />
            <HaircutsGrid items={relatedHaircuts} />
          </div>
        </section>
      )}

      <section className={`section ${relatedHaircuts.length > 0 ? 'section--alt' : ''}`}>
        <div className="container">
          <SectionHeading eyebrow="Також рекомендуємо" title="Інші послуги" align="left" />
          <PriceList items={otherServices} />
          <div className="detail__back">
            <Button to="/posluhy/" variant="outline">
              <Icon name="arrowLeft" size={18} /> Усі послуги та ціни
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}
