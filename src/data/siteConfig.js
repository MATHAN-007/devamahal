export const site = {
  name: 'Deva Mahal A/C',
  tamilName: 'தேவா மஹால்',
  city: 'Jayankondam, Ariyalur District',
  phone: '+91 98425 76555',
  email: '[EMAIL ADDRESS]',
  address: 'Jayankondam, Ariyalur District, Tamil Nadu',
  whatsapp: '919842576555', // digits only, e.g. 91XXXXXXXXXX
  whatsappMessage:
    'Hello Deva Mahal A/C, I would like to enquire about booking your venue for an upcoming celebration. Please share availability and details.',
  mapUrl: 'https://share.google/MwjbLm9eQx5mhRSmL',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Deva%20Mahal%20Jayankondam%20Ariyalur&t=&z=15&ie=UTF8&iwloc=&output=embed',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
};

export function getWhatsAppUrl(customMessage) {
  const digits = (site.whatsapp || '').replace(/\D/g, '');
  const text = customMessage || site.whatsappMessage || `Hello ${site.name},`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function isPlaceholder(value) {
  return !value || (typeof value === 'string' && value.trim().startsWith('['));
}

export function getDisplayValue(value, fallback) {
  return value && value.trim() ? value.trim() : fallback;
}

// Dynamically resolves images present in src/assets so missing optional photos
// fall back gracefully to styled placeholders with zero build or 404 errors.
const assetModules = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

export function getAsset(...candidates) {
  for (const name of candidates) {
    const match = assetModules[`../assets/${name}`];
    if (match) return match;
  }
  return null;
}

export const media = {
  heroDesktopWebp: getAsset('deva-mahal-hero.webp'),
  heroDesktopJpg: getAsset('deva-mahal-hero.jpg'),
  heroMobileWebp: getAsset('deva-mahal-hero-mobile.webp'),
  heroMobileJpg: getAsset('deva-mahal-hero-mobile.jpg'),
  mahal: getAsset('mahal.webp', 'mahal.jpg', 'mahal.jpeg', 'mahal.png'),
  weddingHall: getAsset('wedding-hall.webp', 'wedding-hall.jpg', 'wedding-hall.jpeg', 'wedding-hall.png'),
  diningHall: getAsset('dining-hall.webp', 'dining-hall.jpg', 'dining-hall.jpeg', 'dining-hall.png'),
  founder: getAsset('founder.webp', 'founder.jpg', 'founder.png'),
};

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export const galleryItems = [
  {
    id: 'mahal',
    src: media.mahal || media.heroDesktopWebp || media.heroDesktopJpg,
    fallbackSrc: media.heroDesktopJpg,
    label: 'The Mahal',
    placeholderLabel: 'The Mahal',
    alt: 'Deva Mahal A/C wedding venue exterior',
    tone: 'burgundy-dark',
    aspect: '3 / 4',
    width: 1086,
    height: 1448,
  },
  {
    id: 'wedding-hall',
    src: media.weddingHall,
    label: 'Wedding Hall',
    placeholderLabel: 'Wedding Hall',
    alt: 'Grand wedding hall interior at Deva Mahal A/C',
    tone: 'burgundy',
    aspect: '1484 / 1060',
    width: 1484,
    height: 1060,
  },
  {
    id: 'dining-hall',
    src: media.diningHall,
    label: 'Dining Hall',
    placeholderLabel: 'Dining Hall',
    alt: 'Spacious dining hall at Deva Mahal A/C',
    tone: 'gold',
    aspect: '1454 / 1082',
    width: 1454,
    height: 1082,
  },
];
