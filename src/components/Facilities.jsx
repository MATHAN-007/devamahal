import { media } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SmartImage from './SmartImage';
import './Facilities.css';

const primarySpaces = [
  {
    src: media.weddingHall,
    label: 'Wedding Hall',
    alt: 'Grand A/C wedding hall at Deva Thirumana Mahal A/C, Jayankondam',
    tone: 'burgundy',
    title: 'Grand Wedding Hall',
    description: 'A stately hall for ceremonies and gatherings.',
    width: 1484,
    height: 1060,
  },
  {
    src: media.diningHall,
    label: 'Dining Hall',
    alt: 'Spacious dining hall at Deva Mahal A/C, Ariyalur District',
    tone: 'gold',
    title: 'Spacious Dining Hall',
    description: 'Comfortable dining for family and guests.',
    width: 1454,
    height: 1082,
  },
];

const amenities = [
  {
    title: 'Beautifully Designed Interiors',
    description: 'Warm detailing in every corner.',
  },
  {
    title: 'Air-Conditioned Spaces',
    description: 'Cool, comfortable rooms through the day.',
  },
  {
    title: 'Parking Facilities',
    description: 'Convenient arrival for guests.',
  },
  {
    title: 'Bridal / Guest Rooms',
    description: 'Private rooms for preparing and resting.',
  },
];

export default function Facilities() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="facilities"
      className="section section--cream facilities"
      aria-labelledby="facilities-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="facilities__header">
          <span className="section-label">Venue Highlights</span>
          <h2 id="facilities-heading" className="section-heading">
            Spaces designed for every ritual
          </h2>
        </div>

        <div className="facilities__cards">
          {primarySpaces.map((space) => (
            <article key={space.title} className="facilities__card">
              <div className="facilities__media-wrap">
                <SmartImage
                  src={space.src}
                  alt={space.alt}
                  label={space.label}
                  tone={space.tone}
                  aspectRatio="1454 / 1060"
                  width={space.width}
                  height={space.height}
                  imgClassName="facilities__card-img"
                />
              </div>
              <h3 className="facilities__card-title">{space.title}</h3>
              <p className="facilities__card-desc">{space.description}</p>
            </article>
          ))}
        </div>

        <ul className="facilities__amenities">
          {amenities.map((item) => (
            <li key={item.title} className="facilities__amenity">
              <span className="facilities__star" aria-hidden="true">
                ✦
              </span>
              <h3 className="facilities__amenity-title">{item.title}</h3>
              <p className="facilities__amenity-desc">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
