import Icon from '../ui/Icon.jsx';
import './Faq.css';

export default function Faq({ items, title = 'Часті запитання' }) {
  if (!items?.length) return null;

  return (
    <div className="faq">
      <h2 className="detail__subtitle">{title}</h2>
      {items.map((item) => (
        <details key={item.q} className="faq__item">
          <summary>
            <h3 className="faq__question">{item.q}</h3>
            <Icon name="arrowRight" size={18} className="faq__icon" />
          </summary>
          <p className="faq__answer">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
