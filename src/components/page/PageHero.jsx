import Breadcrumbs from './Breadcrumbs.jsx';
import './PageHero.css';

/** Шапка внутрішньої сторінки: хлібні крихти, H1, лід, довільний вміст (ціна тощо) і фото */
export default function PageHero({ breadcrumbs, title, lead, image, imageRound = false, children }) {
  return (
    <header className="page-hero">
      <div className="container page-hero__inner">
        <div className="page-hero__content">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="page-hero__title">{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {children}
        </div>

        {image && (
          <div className={`page-hero__image ${imageRound ? 'page-hero__image--round' : ''}`}>
            <img src={image} alt="" width="600" height="600" fetchPriority="high" />
          </div>
        )}
      </div>
    </header>
  );
}
