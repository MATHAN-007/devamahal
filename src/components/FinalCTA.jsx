import { media } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './FinalCTA.css';

export default function FinalCTA() {
  const { ref, visible } = useReveal();

  return (
    <section className="final-cta" aria-labelledby="final-cta-heading">
      {media.heroDesktopJpg && (
        <picture className="final-cta__bg">
          {media.heroDesktopWebp && (
            <source type="image/webp" srcSet={media.heroDesktopWebp} />
          )}
          <img
            src={media.heroDesktopJpg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="final-cta__img"
          />
        </picture>
      )}

      <div
        ref={ref}
        className={`final-cta__content reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <h2 id="final-cta-heading" className="final-cta__heading">
          Let&rsquo;s Make Your Special Day Unforgettable.
        </h2>
        <p className="final-cta__text">
          Discover a beautiful venue for the celebrations that matter most.
        </p>
        <a href="#contact" className="btn btn--gold">
          Plan Your Visit
        </a>
      </div>
    </section>
  );
}
