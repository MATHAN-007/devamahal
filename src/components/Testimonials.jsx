import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import './Testimonials.css';

const slides = [
  {
    id: 'wedding',
    quote: '[Sample testimonial: a few warm words from a wedding family.]',
    author: '[NAME], WEDDING FAMILY',
  },
  {
    id: 'reception',
    quote: '[Sample testimonial: a few warm words about the hospitality.]',
    author: '[NAME], RECEPTION HOST',
  },
  {
    id: 'engagement',
    quote: '[Sample testimonial: a few warm words about the venue.]',
    author: '[NAME], ENGAGEMENT FAMILY',
  },
];

export default function Testimonials() {
  const { ref, visible } = useReveal();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused, count]);

  const goPrev = () => setActive((current) => (current - 1 + count) % count);
  const goNext = () => setActive((current) => (current + 1) % count);

  return (
    <section
      className="section testimonials"
      aria-label="Testimonials (sample placeholders, not real reviews)"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      <div
        ref={ref}
        className={`container reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <p className="testimonials__label">
          Testimonials · Sample placeholders, not real reviews
        </p>

        <div className="testimonials__viewport" aria-live="polite" aria-atomic="true">
          {slides.map((slide, index) => (
            <figure
              key={slide.id}
              className={`testimonials__slide ${index === active ? 'is-active' : ''}`.trim()}
              hidden={index !== active}
            >
              <span className="testimonials__mark" aria-hidden="true">
                “
              </span>
              <blockquote className="testimonials__quote">{slide.quote}</blockquote>
              <figcaption className="testimonials__author">{slide.author}</figcaption>
            </figure>
          ))}
        </div>

        <div className="testimonials__controls">
          <button
            type="button"
            className="testimonials__arrow"
            onClick={goPrev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show testimonial ${index + 1}`}
                className={`testimonials__dot ${index === active ? 'is-active' : ''}`.trim()}
                onClick={() => setActive(index)}
              />
            ))}
          </div>

          <button
            type="button"
            className="testimonials__arrow"
            onClick={goNext}
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
