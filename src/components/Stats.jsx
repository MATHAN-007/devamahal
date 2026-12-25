import { useEffect, useRef, useState } from 'react';
import { Award, Snowflake, Star, Users } from 'lucide-react';
import './Stats.css';

const STATS = [
  {
    id: 'capacity',
    Icon: Users,
    type: 'number',
    target: 200,
    decimals: 0,
    suffix: '+',
    displayFinal: '200+',
    label: 'Seating Capacity',
    sub: 'Spacious hall for gatherings',
  },
  {
    id: 'rating',
    Icon: Star,
    type: 'number',
    target: 3.9,
    decimals: 1,
    suffix: '',
    displayFinal: '3.9',
    label: 'Google Rating',
    sub: 'Rated by visiting families',
    showStarFill: true,
  },
  {
    id: 'ac',
    Icon: Snowflake,
    type: 'text',
    displayFinal: 'A/C',
    label: 'Facility',
    sub: 'Cool comfort all day',
  },
  {
    id: 'service',
    Icon: Award,
    type: 'text',
    displayFinal: 'Decades',
    label: 'Of Service',
    sub: 'Trusted local venue',
  },
];

function useCountUp(target, decimals, active, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return undefined;
    }

    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out for a silky deceleration into the final figure
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = target * eased;
      setValue(next);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [active, target, duration]);

  return value.toFixed(decimals);
}

function StatCard({ item, active, index }) {
  const { Icon, type, target = 0, decimals = 0, suffix = '', displayFinal, label, sub, showStarFill } = item;
  const animated = useCountUp(target, decimals, active && type === 'number', 1400);
  const shownValue = type === 'number' ? `${animated}${suffix}` : displayFinal;

  return (
    <article
      className={`stats__card ${active ? 'is-visible' : ''}`}
      style={{ '--stagger': `${index * 110}ms` }}
      aria-label={`${displayFinal} ${label}`}
    >
      <div className="stats__icon-wrap" aria-hidden="true">
        <Icon
          size={20}
          strokeWidth={1.6}
          fill={showStarFill ? 'currentColor' : 'none'}
        />
      </div>

      <div className="stats__value" aria-hidden="true">
        {shownValue}
        {showStarFill && (
          <span className="stats__unit" aria-hidden="true">
            /5
          </span>
        )}
      </div>

      <h3 className="stats__label">{label}</h3>
      <p className="stats__sub">{sub}</p>
      <span className="stats__bar" aria-hidden="true" />
    </article>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || active) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section
      ref={sectionRef}
      className="stats"
      aria-label="Venue highlights at a glance"
    >
      <div className="container">
        <div className="stats__grid">
          {STATS.map((item, index) => (
            <StatCard key={item.id} item={item} active={active} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
