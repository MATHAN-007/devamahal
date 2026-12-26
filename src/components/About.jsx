import { media, site } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SmartImage from './SmartImage';
import './About.css';

const highlights = [
  'Elegant Ambience',
  'Memorable Celebrations',
  'Exceptional Hospitality',
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="section section--ivory about" aria-labelledby="about-heading">
      <div
        ref={ref}
        className={`container about__grid reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="about__media">
          <SmartImage
            src={media.mahal}
            alt="Deva Thirumana Mahal A/C (Deva Mahal) marriage hall exterior in Jayankondam, Ariyalur District"
            label="Deva Mahal"
            tone="burgundy"
            aspectRatio="3 / 4"
            width={1086}
            height={1448}
          />
        </div>

        <div className="about__content">
          <span className="section-label">Welcome to Our World</span>
          <h2 id="about-heading" className="section-heading about__heading">
            A Perfect Setting for Your Special Day
          </h2>
          <p className="about__text">
            {site.fullName} (also known as {site.name}) in {site.city} welcomes
            families with warm hospitality, graceful spaces and an atmosphere
            made for ceremony. From the first ritual to the last farewell, our
            team looks after the details so you can enjoy every moment.
          </p>

          <ul className="about__highlights">
            {highlights.map((item) => (
              <li key={item} className="about__highlight">
                {item}
              </li>
            ))}
          </ul>

          <a href="#why" className="btn btn--outline-burgundy about__cta">
            Discover Our Story
          </a>
        </div>
      </div>
    </section>
  );
}
