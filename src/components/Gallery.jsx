import { useRef, useState } from 'react';
import { galleryItems } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SmartImage from './SmartImage';
import Lightbox from './Lightbox';
import './Gallery.css';

export default function Gallery() {
  const { ref, visible } = useReveal();
  const [activeIndex, setActiveIndex] = useState(null);
  const lastTriggerRef = useRef(null);

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  return (
    <section
      id="gallery"
      className="section section--cream gallery"
      aria-labelledby="gallery-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="gallery__header">
          <span className="section-label">Gallery</span>
          <h2 id="gallery-heading" className="section-heading">
            Moments worth keeping
          </h2>
        </div>

        <div className="gallery__grid">
          {galleryItems.map((item, index) => {
            const isFeatured = index === 0;
            return (
              <button
                key={item.id}
                type="button"
                className={`gallery__item ${isFeatured ? 'gallery__item--large' : ''}`.trim()}
                onClick={(event) => openLightbox(index, event.currentTarget)}
                aria-label={`View ${item.label} in lightbox`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  label={item.placeholderLabel}
                  tone={item.tone}
                  aspectRatio={item.aspect}
                  width={item.width}
                  height={item.height}
                  showSlotPrefix={false}
                  overlayCaption={item.label}
                  imgClassName="gallery__img"
                  className="gallery__media"
                  objectPosition="center center"
                />
              </button>
            );
          })}
        </div>

        <div className="gallery__action">
          <a href="#gallery" className="btn btn--outline-burgundy">
            View All Moments
          </a>
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={galleryItems}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
}
