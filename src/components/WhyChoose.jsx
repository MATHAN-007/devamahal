import { useReveal } from '../hooks/useReveal';
import './WhyChoose.css';

const reasons = [
  {
    title: 'Elegant Architecture',
    description: 'Refined lines and traditional character.',
  },
  {
    title: 'Memorable Wedding Atmosphere',
    description: 'A setting that lifts every ceremony.',
  },
  {
    title: 'Convenient Guest Facilities',
    description: 'Comfort and ease for every guest.',
  },
  {
    title: 'Dedicated Hospitality',
    description: 'A caring team through your celebration.',
  },
  {
    title: 'Beautiful Celebration Spaces',
    description: 'Halls and rooms for every kind of occasion.',
  },
];

export default function WhyChoose() {
  const { ref, visible } = useReveal();

  return (
    <section id="why" className="section section--ivory why" aria-labelledby="why-heading">
      <div
        ref={ref}
        className={`container reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="why__header">
          <span className="section-label">Why Choose Us</span>
          <h2 id="why-heading" className="section-heading">
            Thoughtful from arrival to farewell
          </h2>
        </div>

        <ul className="why__list">
          {reasons.map((item) => (
            <li key={item.title} className="why__row">
              <h3 className="why__title">{item.title}</h3>
              <p className="why__desc">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
