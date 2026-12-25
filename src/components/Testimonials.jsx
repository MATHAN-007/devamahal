import { Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import './Testimonials.css';

const reviews = [
  {
    id: 'govardhan',
    name: 'Govardhan K',
    initials: 'GK',
    meta: 'Local Guide · 55 reviews · 22 photos',
    rating: 3,
    time: '3 years ago',
    quote:
      'Marriage hall is nice. It is big and spacious. Marriage/ any occasion all aged people will come below point to must have been considered in early stage of construction.',
  },
  {
    id: 'sethuraman',
    name: 'Sethuraman Ramalingam',
    initials: 'SR',
    meta: 'Local Guide · 366 reviews · 2,273 photos',
    rating: 5,
    time: 'Edited 5 years ago',
    quote: 'Good and neat marriage Hall at Jayankondam',
  },
  {
    id: 'selvamani',
    name: 'Selvamani Selvarasu',
    initials: 'SS',
    meta: 'Local Guide · 2 reviews · 10 photos',
    rating: 5,
    time: '5 years ago',
    quote: 'Sefty & secure',
  },
];

function StarRow({ rating }) {
  return (
    <div className="testimonials__stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((index) => (
        <Star
          key={index}
          size={15}
          strokeWidth={1.6}
          className={index <= rating ? 'is-filled' : 'is-empty'}
          fill={index <= rating ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="reviews"
      className="section testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="testimonials__header">
          <div>
            <p className="testimonials__label">Guest Feedback · Google Reviews</p>
            <h2 id="testimonials-heading" className="testimonials__heading">
              Words from visiting families
            </h2>
          </div>

          <div className="testimonials__summary" aria-label="3.9 out of 5 Google rating">
            <span className="testimonials__score">3.9</span>
            <div className="testimonials__summary-meta">
              <StarRow rating={4} />
              <span className="testimonials__summary-sub">Google Rating</span>
            </div>
          </div>
        </div>

        <div className="testimonials__grid">
          {reviews.map((review) => (
            <article key={review.id} className="testimonials__card">
              <div className="testimonials__card-top">
                <div className="testimonials__reviewer">
                  <span className="testimonials__avatar" aria-hidden="true">
                    {review.initials}
                  </span>
                  <div className="testimonials__identity">
                    <h3 className="testimonials__name">{review.name}</h3>
                    <p className="testimonials__meta">{review.meta}</p>
                  </div>
                </div>
              </div>

              <div className="testimonials__rating-row">
                <StarRow rating={review.rating} />
                <span className="testimonials__time">{review.time}</span>
              </div>

              <blockquote className="testimonials__quote">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
