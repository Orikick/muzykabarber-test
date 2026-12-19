import { Link, useParams } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import RichText from '../components/ui/RichText.jsx';
import PageHero from '../components/page/PageHero.jsx';
import BookingCard from '../components/page/BookingCard.jsx';
import MediaGallery from '../components/service/MediaGallery.jsx';
import HaircutsGrid from '../components/haircuts/HaircutsGrid.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { haircuts, getHaircutBySlug, haircutPath } from '../data/haircuts.js';
import { getServiceBySlug, formatPrice, servicePath } from '../data/services.js';
import '../components/page/Detail.css';

export default function HaircutPage() {
  const { slug } = useParams();
  const haircut = getHaircutBySlug(slug);

  if (!haircut) return <NotFoundPage />;

  const service = getServiceBySlug(haircut.serviceSlug);
  const otherHaircuts = haircuts.filter((h) => h.slug !== haircut.slug);

  return (
    <article>
      <PageHero
        breadcrumbs={[
          { name: 'Головна', path: '/' },
          { name: 'Стрижки', path: '/stryzhky/' },
          { name: haircut.title, path: haircutPath(haircut.slug) },
        ]}
        title={haircut.h1}
        lead={haircut.shortDescription}
        image={haircut.cover}
      >
        {service && (
          <div className="detail__meta">
            <span className="detail__price">{formatPrice(service.priceFrom, true)}</span>
            <Link to={servicePath(service.slug)} className="detail__duration">
              Послуга «{service.title}» <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </PageHero>

      <section className="section">
        <div className="container detail__layout">
          <div className="detail__body">
            <h2 className="detail__subtitle">Що таке {haircut.title.toLowerCase()}</h2>
            {haircut.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>
                <RichText text={paragraph} />
              </p>
            ))}

            {haircut.variants?.length > 0 && (
              <>
                <h2 className="detail__subtitle detail__subtitle--spaced">Варіанти</h2>
                <ul className="detail__variants">
                  {haircut.variants.map((variant) => (
                    <li key={variant.name} className="detail__variant">
                      <h3>{variant.name}</h3>
                      <p>{variant.text}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {haircut.suits?.length > 0 && (
              <>
                <h2 className="detail__subtitle detail__subtitle--spaced">Кому підходить</h2>
                <ul className="detail__checklist">
                  {haircut.suits.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {haircut.care && (
              <p className="detail__note">
                <RichText text={haircut.care} />
              </p>
            )}
          </div>

          <BookingCard
            label={service ? `${service.title}` : 'Запис'}
            price={service?.priceFrom}
            duration={service?.duration}
          />
        </div>
      </section>

      {haircut.media?.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <SectionHeading eyebrow="Lookbook" title={`${haircut.title}: фото робіт`} align="left" />
            <MediaGallery media={haircut.media} />
          </div>
        </section>
      )}

      {otherHaircuts.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Ще стилі" title="Інші стрижки" align="left" />
            <HaircutsGrid items={otherHaircuts} />
            <div className="detail__back">
              <Button to="/stryzhky/" variant="outline">
                <Icon name="arrowLeft" size={18} /> Усі стрижки
              </Button>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
