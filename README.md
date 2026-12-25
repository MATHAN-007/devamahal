# Deva Mahal A/C (தேவா மஹால்)

A responsive, one-page wedding venue website built with React 18, Vite, and plain CSS with custom properties.

## Quick start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 1. Edit business details

All business details live in a single file: **`src/data/siteConfig.js`**.

```js
export const site = {
  name: 'Deva Mahal A/C',
  tamilName: 'தேவா மஹால்',
  city: '[CITY, STATE]',
  phone: '[PHONE NUMBER]',
  email: '[EMAIL ADDRESS]',
  address: '[FULL ADDRESS]',
  whatsapp: '', // digits only, e.g. '919876543210'
  mapEmbedUrl: '', // Google Maps embed iframe src URL
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
};
```

- When `whatsapp` is set, submitting the enquiry form opens a pre-filled WhatsApp message.
- If `whatsapp` is empty and `email` is set to a real address (not `[EMAIL ADDRESS]`), the form opens a pre-filled `mailto:` link.
- JSON-LD `EventVenue` structured data automatically reflects only the real values configured here.
- Empty or bracketed values remain safely displayed as placeholders.

## 2. Swap or add photography

Place your venue photos in **`src/assets/`**:

| File | Used in |
| --- | --- |
| `deva-mahal-hero.jpg` & `.webp` | Desktop hero background, Final CTA, Gallery |
| `deva-mahal-hero-mobile.jpg` & `.webp` | Mobile hero portrait crop (4:5) |
| `wedding-hall.jpg` (or `.webp`/`.png`) | About, Facilities, Gallery |
| `dining-hall.jpg` (or `.webp`/`.png`) | Facilities, Gallery |

Until `wedding-hall.jpg` and `dining-hall.jpg` are added to `src/assets/`, the site gracefully renders styled burgundy/gold placeholder blocks matching the approved design—with zero broken images or 404 console errors. Once dropped in, Vite bundles them automatically.

Also update `public/og-image.jpg` if you replace the hero photo so social share previews stay current.

## 3. Replace sample testimonials

Sample testimonial placeholders live in `src/components/Testimonials.jsx`. Replace them only with verified reviews from real families before launching, and update the section label accordingly.

## 4. Deploy

### Vercel
1. Push this folder to a Git repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel detects Vite automatically (`npm run build`, output directory `dist`). Click **Deploy**.

### Netlify
1. Push this folder to a Git repository.
2. Import the repository in [Netlify](https://www.netlify.com/).
3. Set Build command to `npm run build` and Publish directory to `dist`. Click **Deploy site**.

## Notes on the hero photograph

- The ornate gold frame and blue border from the supplied exterior photo have been cropped out.
- The mobile portrait crop (`deva-mahal-hero-mobile.jpg`) keeps the Tamil signboard (**தேவா மஹால் A/C**) centred while cropping out the adjacent medical shop signboards.
- Please confirm with the venue owner whether the adjacent medical shop signboards visible on the lower left of the desktop hero photograph are acceptable, or supply an alternate exterior photograph if preferred.
