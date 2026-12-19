import Button from '../components/ui/Button.jsx';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="not-found__code">404</span>
        <h1 className="not-found__title">Сторінку не знайдено</h1>
        <p className="not-found__text">Можливо, її було переміщено або видалено.</p>
        <Button to="/">На головну</Button>
      </div>
    </section>
  );
}
