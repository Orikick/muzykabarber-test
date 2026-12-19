import Button from '../components/ui/Button.jsx';
import PageHero from '../components/page/PageHero.jsx';
import HaircutsGrid from '../components/haircuts/HaircutsGrid.jsx';
import { haircuts } from '../data/haircuts.js';
import { site } from '../data/site.js';
import '../components/page/Detail.css';

export default function HaircutsIndexPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: 'Головна', path: '/' },
          { name: 'Стрижки', path: '/stryzhky/' },
        ]}
        title="Чоловічі стрижки"
        lead="Популярні стилі з фото робіт наших барберів. Не знаєте, що обрати? Барбер підбере форму під вас на консультації."
      />

      <section className="section">
        <div className="container">
          <HaircutsGrid items={haircuts} headingLevel={2} />
          <div className="detail__back">
            <Button href={site.bookingUrl} size="lg">
              Записатися на стрижку
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
