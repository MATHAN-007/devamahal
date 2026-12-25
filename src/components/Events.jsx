import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import weddingImg from '../assets/events/event-wedding.webp';
import engagementImg from '../assets/events/event-engagement.webp';
import valaikaappuImg from '../assets/events/event-valaikaappu.webp';
import birthdayImg from '../assets/events/event-birthday.webp';
import './Events.css';

const slides = [
  {
    id: 'wedding',
    number: '01',
    title: 'Traditional Weddings',
    description: 'Sacred rituals hosted with timeless grace and care.',
    image: weddingImg,
    alt: 'AI-generated illustration of a traditional South Asian wedding stage setup',
  },
  {
    id: 'engagement',
    number: '02',
    title: 'Engagement Ceremonies',
    description: 'An intimate, joyful beginning to your journey together.',
    image: engagementImg,
    alt: 'AI-generated illustration of a lavender-themed engagement ceremony stage',
  },
  {
    id: 'valaikaappu',
    number: '03',
    title: 'Valaikaappu Ceremonies',
    description: 'Warm family blessings surrounded by floral elegance.',
    image: valaikaappuImg,
    alt: 'AI-generated illustration of a Valaikaappu ceremony on a floral stage',
  },
  {
    id: 'birthday',
    number: '04',
    title: 'Birthday Celebrations',
    description: 'Memorable milestone gatherings for loved ones.',
    image: birthdayImg,
    alt: 'AI-generated illustration of a lavender birthday celebration on stage',
  },
];

export default function Events() {
  const { ref, visible } = useReveal();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused, count]);

  const goPrev = () => setActive((current) => (current - 1 + count) % count);
  const goNext = () => setActive((current) => (current + 1) % count);

  const current = slides[active];

  return (
    <section
      id="events"
      className="section section--ivory events"
      aria-labelledby="events-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="events__header">
          <span className="section-label">The Wedding Experience</span>
          <h2 id="events-heading" className="section-heading">
            Celebrations we host
          </h2>
        </div>

        <div
          className="events__layout"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
        >
          <div className="events__viewer">
            <div className="events__stage" aria-live="polite">
              {slides.map((slide, index) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`events__slide-img ${index === active ? 'is-active' : ''}`.trim()}
                  aria-hidden={index !== active}
                />
              ))}

              <div className="events__stage-bar">
                <div className="events__stage-meta">
                  <span className="events__stage-count">
                    {current.number} / 0{count}
                  </span>
                  <span className="events__stage-title">{current.title}</span>
                </div>

                <div className="events__controls">
                  <button
                    type="button"
                    className="events__btn"
                    onClick={goPrev}
                    aria-label="Previous celebration slide"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="events__btn"
                    onClick={goNext}
                    aria-label="Next celebration slide"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="events__footer-note">
              <p className="events__disclaimer">
                * Images generated with AI for illustration purposes only.
              </p>
              <div className="events__dots" role="tablist" aria-label="Choose celebration">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    aria-label={`Show ${slide.title}`}
                    className={`events__dot ${index === active ? 'is-active' : ''}`.trim()}
                    onClick={() => setActive(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          <ol className="events__list">
            {slides.map((item, index) => {
              const isActive = index === active;
              return (
                <li
                  key={item.id}
                  className={`events__row ${isActive ? 'is-active' : ''}`.trim()}
                >
                  <button
                    type="button"
                    className="events__row-btn"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setActive(index)}
                  >
                    <span className="events__num" aria-hidden="true">
                      {item.number}
                    </span>
                    <span className="events__row-copy">
                      <span className="events__title">{item.title}</span>
                      <span className="events__desc">{item.description}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
