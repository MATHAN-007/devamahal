import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './Lightbox.css';

export default function Lightbox({ items, activeIndex, onChangeIndex, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const touchStartX = useRef(null);

  const count = items.length;
  const current = items[activeIndex];

  const goPrev = () => {
    onChangeIndex((activeIndex - 1 + count) % count);
  };

  const goNext = () => {
    onChangeIndex((activeIndex + 1) % count);
  };

  useEffect(() => {
    document.body.classList.add('nav-locked');
    closeBtnRef.current?.focus();

    return () => {
      document.body.classList.remove('nav-locked');
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + count) % count);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % count);
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, count, onChangeIndex, onClose]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!current) return null;

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${current.label} image viewer`}
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="lightbox__btn lightbox__close"
        aria-label="Close gallery viewer"
        onClick={onClose}
      >
        <X size={24} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="lightbox__btn lightbox__nav lightbox__prev"
        aria-label="Previous image"
        onClick={goPrev}
      >
        <ChevronLeft size={28} aria-hidden="true" />
      </button>

      <figure className="lightbox__figure">
        {current.src ? (
          <img
            src={current.src}
            alt={current.alt}
            className="lightbox__img"
          />
        ) : (
          <div className={`lightbox__placeholder lightbox__placeholder--${current.tone}`}>
            <span className="lightbox__placeholder-label">
              Photo slot: {current.placeholderLabel}
            </span>
          </div>
        )}
        <figcaption className="lightbox__caption">
          <span>{current.label}</span>
          <span className="lightbox__count">
            {activeIndex + 1} / {count}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox__btn lightbox__nav lightbox__next"
        aria-label="Next image"
        onClick={goNext}
      >
        <ChevronRight size={28} aria-hidden="true" />
      </button>
    </div>
  );
}
