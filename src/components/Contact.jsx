import { useState } from 'react';
import { getDisplayValue, isPlaceholder, site } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const EVENT_TYPES = [
  'Traditional Wedding',
  'Engagement Ceremony',
  'Reception Celebration',
  'Family Function',
  'Special Event',
];

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function Contact() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    eventType: EVENT_TYPES[0],
    date: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const addressDisplay = getDisplayValue(site.address, '[FULL ADDRESS]');
  const phoneDisplay = getDisplayValue(site.phone, '[PHONE NUMBER]');
  const emailDisplay = getDisplayValue(site.email, '[EMAIL ADDRESS]');

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) {
      setStatusMessage('');
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const digits = form.phone.replace(/\D/g, '');
    const normalizedPhone =
      digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^\d{10}$/.test(normalizedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }

    if (form.date) {
      if (form.date < getTodayIso()) {
        nextErrors.date = 'Preferred date cannot be in the past.';
      }
    }

    return nextErrors;
  };

  // Single submission handler so a real backend API can replace this easily later.
  const submitEnquiry = async (payload) => {
    const summaryLines = [
      `Hello ${site.name},`,
      `Name: ${payload.name.trim()}`,
      `Phone: ${payload.phone.trim()}`,
      `Event Type: ${payload.eventType}`,
      payload.date ? `Preferred Date: ${payload.date}` : null,
      payload.message.trim() ? `Message: ${payload.message.trim()}` : null,
    ].filter(Boolean);

    const bodyText = summaryLines.join('\n');
    const whatsappDigits = (site.whatsapp || '').replace(/\D/g, '');

    if (whatsappDigits) {
      const url = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(bodyText)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      return { channel: 'WhatsApp' };
    }

    if (!isPlaceholder(site.email)) {
      const subject = `Venue Enquiry — ${payload.eventType}`;
      const mailtoUrl = `mailto:${encodeURIComponent(site.email)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      return { channel: 'email' };
    }

    // No WhatsApp or real email configured yet — keep details ready without opening a broken link.
    return { channel: 'draft' };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setStatusMessage('');

    try {
      const result = await submitEnquiry(form);
      if (result.channel === 'WhatsApp') {
        setStatusMessage(
          'Thank you. Your enquiry has been prepared in WhatsApp — please send the message there to reach us.'
        );
      } else if (result.channel === 'email') {
        setStatusMessage(
          'Thank you. Your email client should now open with your enquiry details ready to send.'
        );
      } else {
        setStatusMessage(
          'Thank you — your enquiry details are validated and ready. Add a WhatsApp number or email address in src/data/siteConfig.js to connect live submissions.'
        );
      }
      setForm({
        name: '',
        phone: '',
        eventType: EVENT_TYPES[0],
        date: '',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="section section--cream contact"
      aria-labelledby="contact-heading"
    >
      <div
        ref={ref}
        className={`container contact__grid reveal ${visible ? 'is-visible' : ''}`.trim()}
      >
        <div className="contact__info">
          <span className="section-label">Visit Us</span>
          <h2 id="contact-heading" className="section-heading contact__heading">
            Plan your visit
          </h2>

          <dl className="contact__details">
            <div className="contact__detail">
              <dt>Address</dt>
              <dd>
                {site.mapUrl ? (
                  <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
                    {addressDisplay}
                  </a>
                ) : (
                  addressDisplay
                )}
              </dd>
            </div>
            <div className="contact__detail">
              <dt>Phone</dt>
              <dd>
                {!isPlaceholder(site.phone) ? (
                  <a href={`tel:${site.phone.replace(/\s+/g, '')}`}>{phoneDisplay}</a>
                ) : (
                  phoneDisplay
                )}
              </dd>
            </div>
            <div className="contact__detail">
              <dt>Email</dt>
              <dd>
                {!isPlaceholder(site.email) ? (
                  <a href={`mailto:${site.email}`}>{emailDisplay}</a>
                ) : (
                  emailDisplay
                )}
              </dd>
            </div>
          </dl>

          <div className="contact__map">
            {site.mapEmbedUrl ? (
              <iframe
                title={`${site.name} location map`}
                src={site.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="contact__map-placeholder">
                <span>Google Maps embed placeholder</span>
              </div>
            )}
          </div>
          {site.mapUrl && (
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__map-link"
            >
              Open in Google Maps &rarr;
            </a>
          )}
        </div>

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="contact__field">
            <label htmlFor="enquiry-name">Name</label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={updateField('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
              required
            />
            {errors.name && (
              <span id="enquiry-name-error" className="contact__error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="contact__field">
            <label htmlFor="enquiry-phone">Phone</label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit phone number"
              value={form.phone}
              onChange={updateField('phone')}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
              required
            />
            {errors.phone && (
              <span id="enquiry-phone-error" className="contact__error" role="alert">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="contact__field">
            <label htmlFor="enquiry-event">Event Type</label>
            <select
              id="enquiry-event"
              name="eventType"
              value={form.eventType}
              onChange={updateField('eventType')}
            >
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="contact__field">
            <label htmlFor="enquiry-date">Preferred Date</label>
            <input
              id="enquiry-date"
              name="date"
              type="date"
              min={getTodayIso()}
              value={form.date}
              onChange={updateField('date')}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'enquiry-date-error' : undefined}
            />
            {errors.date && (
              <span id="enquiry-date-error" className="contact__error" role="alert">
                {errors.date}
              </span>
            )}
          </div>

          <div className="contact__field">
            <label htmlFor="enquiry-message">Message</label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={4}
              placeholder="Tell us about your celebration"
              value={form.message}
              onChange={updateField('message')}
            />
          </div>

          <button type="submit" className="btn btn--gold contact__submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send Enquiry'}
          </button>

          {statusMessage && (
            <p className="contact__status" role="status" aria-live="polite">
              {statusMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
