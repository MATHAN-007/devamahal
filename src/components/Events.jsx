import { useReveal } from '../hooks/useReveal';
import './Events.css';

const eventList = [
  {
    number: '01',
    title: 'Traditional Weddings',
    description: 'Rituals held with grace and care.',
  },
  {
    number: '02',
    title: 'Engagement Ceremonies',
    description: 'An intimate start to the journey.',
  },
  {
    number: '03',
    title: 'Reception Celebrations',
    description: 'An evening for family and friends.',
  },
  {
    number: '04',
    title: 'Family Functions',
    description: 'Gatherings that bring everyone together.',
  },
  {
    number: '05',
    title: 'Special Events',
    description: 'Milestones worth celebrating well.',
  },
];

export default function Events() {
  const { ref, visible } = useReveal();

  return (
    <section id="events" className="section section--ivory events" aria-labelledby="events-heading">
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

        <ol className="events__list">
          {eventList.map((item) => (
            <li key={item.number} className="events__row">
              <span className="events__num" aria-hidden="true">
                {item.number}
              </span>
              <h3 className="events__title">{item.title}</h3>
              <p className="events__desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
