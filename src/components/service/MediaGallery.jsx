import { useState } from 'react';
import Icon from '../ui/Icon.jsx';
import Lightbox from './Lightbox.jsx';
import './MediaGallery.css';

/** Відео з файлу. Якщо файл ще не додано — показує заглушку. */
function VideoItem({ item }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="media-gallery__fallback">
        <Icon name="play" size={32} />
        <span>Відео незабаром</span>
      </div>
    );
  }

  return (
    <video
      src={item.src}
      poster={item.poster}
      controls
      preload="none"
      playsInline
      onError={() => setHasError(true)}
    />
  );
}

function YoutubeItem({ item }) {
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${item.id}`}
      title={item.title || 'Відео'}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}

export default function MediaGallery({ media = [] }) {
  const images = media.filter((item) => item.type === 'image');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (media.length === 0) return null;

  return (
    <>
      <ul className="media-gallery">
        {media.map((item, index) => {
          const key = `${item.type}-${item.src || item.id}-${index}`;

          if (item.type === 'video') {
            return (
              <li key={key} className="media-gallery__item media-gallery__item--video">
                <VideoItem item={item} />
              </li>
            );
          }

          if (item.type === 'youtube') {
            return (
              <li key={key} className="media-gallery__item media-gallery__item--video">
                <YoutubeItem item={item} />
              </li>
            );
          }

          const imageIndex = images.indexOf(item);
          return (
            <li key={key} className="media-gallery__item">
              <button
                className="media-gallery__image-btn"
                onClick={() => setLightboxIndex(imageIndex)}
                aria-label={`Відкрити фото: ${item.alt || imageIndex + 1}`}
              >
                <img src={item.src} alt={item.alt || ''} loading="lazy" />
              </button>
            </li>
          );
        })}
      </ul>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
