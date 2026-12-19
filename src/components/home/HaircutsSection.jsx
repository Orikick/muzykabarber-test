import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import HaircutsGrid from '../haircuts/HaircutsGrid.jsx';
import { haircuts } from '../../data/haircuts.js';

export default function HaircutsSection() {
  return (
    <section className="section" id="haircuts">
      <div className="container">
        <SectionHeading
          eyebrow="Lookbook"
          title="Популярні стрижки"
          subtitle="Фото робіт наших барберів. Оберіть стиль — і ми підберемо його саме під вас."
        />
        <HaircutsGrid items={haircuts} />
        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <Button to="/stryzhky/" variant="outline">
            Усі стрижки
          </Button>
        </div>
      </div>
    </section>
  );
}
