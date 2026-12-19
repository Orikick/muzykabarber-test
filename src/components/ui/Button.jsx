import { Link } from 'react-router-dom';
import './Button.css';

/**
 * Універсальна кнопка.
 *  - to      → внутрішнє посилання (react-router)
 *  - href    → зовнішнє посилання / tel: / mailto:
 *  - інакше  → <button>
 * variant: 'primary' | 'outline' | 'ghost'
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
