import { Fragment } from 'react';
import { Link } from 'react-router-dom';

// Перетворює посилання у форматі [текст](/адреса/) на справжні посилання.
// Внутрішні адреси (починаються з /) — через React Router, зовнішні — у новій вкладці.
// Приклад у даних: 'Поєднується з [фейдом](/stryzhky/feid/).'
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export default function RichText({ text }) {
  if (!text) return null;

  const parts = [];
  let lastIndex = 0;
  for (const match of text.matchAll(LINK_RE)) {
    const [whole, label, href] = match;
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    parts.push(
      href.startsWith('/') ? (
        <Link key={match.index} to={href} className="text-link">
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href} className="text-link" target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ),
    );
    lastIndex = match.index + whole.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));

  return parts.map((part, index) => <Fragment key={index}>{part}</Fragment>);
}

/** Текст без розмітки посилань — для мета-тегів, alt тощо */
export function plainText(text = '') {
  return text.replace(LINK_RE, '$1');
}
