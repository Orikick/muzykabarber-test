import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../ui/Icon.jsx';
import './Lightbox.css';

export default function Lightbox({ images, index, onChange, onClose }) {
  const total = images.length;
  const image = images[index];

  const prev = () => onChange((index - 1 + total) % total);
  const next = () => onChange((index + 1) % total);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onChange((index - 1 + total) % total);
      if (event.key === 'ArrowRight') onChange((index + 1) % total);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [index, total, onChange, onClose]);

  if (!image) return null;

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button className="lightbox__close" onClick={onClose} aria-label="Закрити">
        <Icon name="close" size={28} />
      </button>

      {total > 1 && (
        <button
          className="lightbox__nav lightbox__nav--prev"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Попереднє фото"
        >
          <Icon name="arrowLeft" size={28} />
        </button>
      )}

      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.alt || ''} />
        <figcaption>
          {image.alt && <span>{image.alt}</span>}
          {total > 1 && (
            <span className="lightbox__counter">
              {index + 1} / {total}
            </span>
          )}
        </figcaption>
      </figure>

      {total > 1 && (
        <button
          className="lightbox__nav lightbox__nav--next"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Наступне фото"
        >
          <Icon name="arrowRight" size={28} />
        </button>
      )}
    </div>,
    document.body,
  );
}
