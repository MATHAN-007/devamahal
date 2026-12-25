import { useState } from 'react';
import { getDisplayValue, getWhatsAppUrl, isPlaceholder, site } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const EVENT_TYPES = [
  'Traditional Wedding',
  'Engagement Ceremony',
  'Valaikaappu Ceremony',
  'Birthday Celebration',
  'Reception Celebration',
  'Family Function',
  'Special Event',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  eventType: EVENT_TYPES[0],
  eventDate: '',
  guests: '',
  message: '',
};

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function Contact() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const addressDisplay = getDisplayValue(site.address, '[FULL ADDRESS]');
  const phoneDisplay = getDisplayValue(site.phone, '[PHONE NUMBER]');
  const emailDisplay = getDisplayValue(site.email, '[EMAIL ADDRESS]');

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digits = form.phone.replace(/\D/g, '');
    const normalizedPhone =
      digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^\d{10}$/.test(normalizedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }

    if (form.eventDate && form.eventDate < getTodayIso()) {
      nextErrors.eventDate = 'Event date cannot be in the past.';
    }

    if (form.guests.trim()) {
      const guestCount = Number(form.guests);
      if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 5000) {
        nextErrors.guests = 'Enter a valid guest count (1–5000).';
      }
    }

    return nextErrors;
  };

  // Single submission handler sending enquiry via EmailJS REST API (public key only).
  const submitEnquiry = async (payload) => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      title: `${payload.eventType} Enquiry`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      event_type: payload.eventType,
      event_date: payload.eventDate || 'Not specified',
      guests: payload.guests.trim() || 'Not specified',
      message: payload.message.trim() || 'No additional message provided.',
    };

    if (serviceId && templateId && publicKey) {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: templateParams,
        }),
      });

      if (!response.ok) {
        throw new Error(`Email service returned ${response.status}`);
      }

      return { channel: 'emailjs' };
    }

    // Fallback to WhatsApp if EmailJS env vars aren't configured in this environment.
    if (site.whatsapp) {
      const fallbackText = [
        `Hello ${site.name},`,
        `Name: ${templateParams.name}`,
        `Email: ${templateParams.email}`,
        `Phone: ${templateParams.phone}`,
        `Event Type: ${templateParams.event_type}`,
        `Event Date: ${templateParams.event_date}`,
        `Expected Guests: ${templateParams.guests}`,
        `Message: ${templateParams.message}`,
      ].join('\n');
      window.open(getWhatsAppUrl(fallbackText), '_blank', 'noopener,noreferrer');
      return { channel: 'whatsapp' };
    }

    throw new Error('Enquiry service is not configured.');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await submitEnquiry(form);
      if (result.channel === 'emailjs') {
        setStatus({
          type: 'success',
          message:
            'Thank you! Your enquiry has been sent to Deva Mahal A/C. Our team will get back to you shortly.',
        });
      } else {
        setStatus({
          type: 'success',
          message:
            'Your enquiry has been prepared in WhatsApp — please send the message there to reach us.',
        });
      }
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not send your enquiry right now. Please try again or reach us directly on WhatsApp or phone.',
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
            <label htmlFor="enquiry-name">Name *</label>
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

          <div className="contact__row">
            <div className="contact__field">
              <label htmlFor="enquiry-email">Email *</label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={updateField('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                required
              />
              {errors.email && (
                <span id="enquiry-email-error" className="contact__error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="enquiry-phone">Phone *</label>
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
          </div>

          <div className="contact__field">
            <label htmlFor="enquiry-event">Event Type</label>
            <select
              id="enquiry-event"
              name="event_type"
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

          <div className="contact__row">
            <div className="contact__field">
              <label htmlFor="enquiry-date">Event Date</label>
              <input
                id="enquiry-date"
                name="event_date"
                type="date"
                min={getTodayIso()}
                value={form.eventDate}
                onChange={updateField('eventDate')}
                aria-invalid={Boolean(errors.eventDate)}
                aria-describedby={errors.eventDate ? 'enquiry-date-error' : undefined}
              />
              {errors.eventDate && (
                <span id="enquiry-date-error" className="contact__error" role="alert">
                  {errors.eventDate}
                </span>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="enquiry-guests">Expected Guests</label>
              <input
                id="enquiry-guests"
                name="guests"
                type="number"
                inputMode="numeric"
                min="1"
                max="5000"
                placeholder="e.g. 200"
                value={form.guests}
                onChange={updateField('guests')}
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={errors.guests ? 'enquiry-guests-error' : undefined}
              />
              {errors.guests && (
                <span id="enquiry-guests-error" className="contact__error" role="alert">
                  {errors.guests}
                </span>
              )}
            </div>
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

          {status.message && (
            <p
              className={`contact__status ${
                status.type === 'error' ? 'contact__status--error' : ''
              }`.trim()}
              role={status.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
