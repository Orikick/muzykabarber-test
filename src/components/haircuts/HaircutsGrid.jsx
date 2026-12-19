import HaircutCard from './HaircutCard.jsx';
import './HaircutsGrid.css';

export default function HaircutsGrid({ items, headingLevel }) {
  return (
    <ul className="haircuts-grid">
      {items.map((haircut) => (
        <li key={haircut.slug}>
          <HaircutCard haircut={haircut} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
