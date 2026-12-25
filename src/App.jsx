import { useEffect } from 'react';
import { isPlaceholder, site } from './data/siteConfig';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Facilities from './components/Facilities';
import Events from './components/Events';
import Gallery from './components/Gallery';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function buildJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    name: site.name,
    alternateName: site.tamilName,
  };

  if (!isPlaceholder(site.phone)) {
    data.telephone = site.phone;
  }
  if (!isPlaceholder(site.email)) {
    data.email = site.email;
  }
  if (!isPlaceholder(site.address) || !isPlaceholder(site.city)) {
    data.address = {
      '@type': 'PostalAddress',
      ...(isPlaceholder(site.address) ? {} : { streetAddress: site.address }),
      ...(isPlaceholder(site.city) ? {} : { addressLocality: site.city }),
    };
  }

  const sameAs = Object.values(site.social || {}).filter(Boolean);
  if (sameAs.length > 0) {
    data.sameAs = sameAs;
  }

  return data;
}

export default function App() {
  useEffect(() => {
    const scriptId = 'deva-mahal-jsonld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildJsonLd());

    return () => {
      script?.remove();
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <Facilities />
        <Events />
        <Gallery />
        <WhyChoose />
        <Testimonials />
        <Contact />
        <FinalCTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
