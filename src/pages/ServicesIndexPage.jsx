import Button from '../components/ui/Button.jsx';
import PageHero from '../components/page/PageHero.jsx';
import PriceList from '../components/services/PriceList.jsx';
import { services } from '../data/services.js';
import { site } from '../data/site.js';
import '../components/page/Detail.css';

export default function ServicesIndexPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: 'Головна', path: '/' },
          { name: 'Послуги', path: '/posluhy/' },
        ]}
        title="Послуги та ціни"
        lead={`Чоловічі стрижки, борода, камуфляж сивини та інші послуги ${site.name} у Львові. Ціна залежить від рівня барбера.`}
      />

      <section className="section">
        <div className="container">
          <PriceList items={services} headingLevel={2} />
          <div className="detail__back">
            <Button href={site.bookingUrl} size="lg">
              Записатися онлайн
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
