import { Facebook, Instagram, Youtube } from 'lucide-react';
import { getDisplayValue, isPlaceholder, media, site } from '../data/siteConfig';
import './Footer.css';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

const facilityLinks = [
  'Wedding Hall',
  'Dining Hall',
  'Guest Rooms',
  'Parking',
];

const socialEntries = [
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
];

export default function Footer() {
  const cityDisplay = getDisplayValue(site.city, '[CITY, STATE]');
  const phoneDisplay = getDisplayValue(site.phone, '[PHONE NUMBER]');
  const emailDisplay = getDisplayValue(site.email, '[EMAIL ADDRESS]');
  const addressDisplay = getDisplayValue(site.address, '[FULL ADDRESS]');

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <h2 className="footer__name">{site.name}</h2>
            <p className="footer__tamil" lang="ta">
              {site.tamilName}
            </p>
            <p className="footer__desc">
              {site.fullName} — a graceful marriage hall in {cityDisplay} for
              weddings, receptions and family celebrations.
            </p>

            {media.founder && (
              <div className="footer__founder">
                <img
                  src={media.founder}
                  alt={`Founder of ${site.name}`}
                  width="76"
                  height="76"
                  loading="lazy"
                  decoding="async"
                  className="footer__founder-img"
                />
                <div className="footer__founder-meta">
                  <span className="footer__founder-role">Founder</span>
                  <p className="footer__founder-tagline">&ldquo;Smile Always&rdquo;</p>
                </div>
              </div>
            )}
          </div>

          <div>
            <h3 className="footer__col-title">Quick Links</h3>
            <ul className="footer__list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Our Facilities</h3>
            <ul className="footer__list">
              {facilityLinks.map((item) => (
                <li key={item}>
                  <a href="#facilities" className="footer__link">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Contact</h3>
            <ul className="footer__list footer__contact">
              <li>
                {!isPlaceholder(site.phone) ? (
                  <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="footer__link">
                    {phoneDisplay}
                  </a>
                ) : (
                  phoneDisplay
                )}
              </li>
              <li>
                {!isPlaceholder(site.email) ? (
                  <a href={`mailto:${site.email}`} className="footer__link">
                    {emailDisplay}
                  </a>
                ) : (
                  emailDisplay
                )}
              </li>
              <li>
                {site.mapUrl ? (
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__link"
                  >
                    {addressDisplay}
                  </a>
                ) : (
                  addressDisplay
                )}
              </li>
            </ul>

            <ul className="footer__socials" aria-label="Social media">
              {socialEntries.map(({ key, label, Icon }) => {
                const url = site.social?.[key];
                return (
                  <li key={key}>
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__social-link"
                        aria-label={label}
                      >
                        <Icon size={16} aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    ) : (
                      <span className="footer__social-link footer__social-link--inactive">
                        <Icon size={16} aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; 2026 {site.fullName} ({site.name}). All rights reserved.
          </p>
          <p className="footer__legal">
            <a href="#contact" className="footer__legal-link">
              Privacy Policy
            </a>
            <span aria-hidden="true"> · </span>
            <a href="#contact" className="footer__legal-link">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
