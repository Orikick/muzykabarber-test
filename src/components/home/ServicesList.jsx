import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import PriceList from '../services/PriceList.jsx';
import { services } from '../../data/services.js';
import { site } from '../../data/site.js';
import './ServicesList.css';

// На головній — лише послуги з showOnHome: true (див. src/data/services.js)
const homeServices = services.filter((service) => service.showOnHome);

export default function ServicesList() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="Послуги"
          title="Послуги та ціни"
          subtitle="Натисніть на послугу, щоб побачити опис, варіанти та фото робіт."
        />

        <PriceList items={homeServices} />

        <div className="services-list__actions">
          <Button to="/posluhy/" variant="outline">
            Усі послуги ({services.length})
          </Button>
          <Button href={site.bookingUrl}>Записатися</Button>
        </div>
      </div>
    </section>
  );
}
