# Landing Page Update Prompt: Video Hero + Separate White Navbar

The website is **already built** (React + Vite). Change **only the navbar and the hero/landing section**. Every other section, the routing, the content and the design tokens must stay exactly as they are.

## 1. What to change (and why)
Current state: the hero is a full-screen Mahal photo with a dark tint, large left-aligned text, and a transparent navbar sitting on top of the photo.

Target state (style reference: vijaykrishnamahal.com):
1. **Navbar**: a separate, solid **white** bar at the top. It never overlaps or tints the hero. No transparent mode, no change on scroll.
2. **Hero background**: a looping **video**, fully clear. **No overlay, no tint, no opacity, no filter** on the video.
3. **Hero text**: not large left-aligned text. Instead one **small box centred** on the video, containing the heading, one short description and the buttons.
4. **Performance**: the video must never cause lag or delay the page. It loads after the page is ready and fades in over a poster image.
5. **Responsive**: correct on desktop and mobile.

## 2. Step 0: inspect before editing
Search the project and briefly list what you will touch: the Navbar component and its CSS, the Hero/landing component and its CSS, any scroll listener that toggles a transparent/solid navbar, any hero top padding added to make room for an overlay navbar, and the old hero background-image import. Keep the existing component names, export style, file locations and the existing nav link `href`s (`#about`, `#facilities`, `#gallery`, `#events`, `#contact`). Adapt the code below to the project's conventions (CSS Modules vs plain CSS, file names), but keep its behaviour and measurements.

## 3. Assets (already prepared, do not re-encode)
Place these files in `src/assets/video/` and do not rename them:
- `hero-desktop.mp4` (4.2 MB, 1600px wide, 24fps, no audio)
- `hero-mobile.mp4` (2.1 MB, 960px wide, 24fps, no audio)
- `hero-poster.jpg` and `hero-poster-mobile.jpg` (first frame of the video)

Never add the original 18 MB video to the repo. Remove the old hero background image import and its CSS only if nothing else uses it.

## 4. Navbar: solid white, separate from the hero
Replace the navbar markup and CSS with the version below (keep the existing links and the `Book a Visit` target). Remove the scroll listener that switched the navbar from transparent to solid, since it is now always solid. Keep the existing mobile menu behaviour if it already works; otherwise use this one.

`Navbar.jsx`
```jsx
import { useEffect, useState } from 'react';
import './navbar.css';

const links = ['Home', 'About', 'Facilities', 'Gallery', 'Events', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = open ? 'hidden' : '';
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="nav">
      <div className="nav__bar">
        <a className="nav__logo" href="#top" onClick={() => setOpen(false)}>
          Deva Mahal A/C<small>தேவா மஹால்</small>
        </a>
        <nav id="menu" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map((l) => (
            <a key={l} href={l === 'Home' ? '#top' : `#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a className="nav__cta" href="#contact" onClick={() => setOpen(false)}>Book a Visit</a>
        </nav>
        <button className={`nav__burger ${open ? 'is-open' : ''}`} aria-label="Menu"
          aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  );
}
```
`navbar.css`
```css
:root{--nav-h:76px}
.nav{position:sticky;top:0;z-index:50;background:#fff;box-shadow:0 1px 0 #E4D9C3,0 4px 14px rgba(41,37,34,.06)}
.nav__bar{max-width:1360px;height:var(--nav-h);margin:0 auto;padding:0 clamp(16px,5vw,80px);display:flex;align-items:center;justify-content:space-between}
.nav__logo{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:600;color:#641E2B;letter-spacing:.04em;line-height:1;text-decoration:none}
.nav__logo small{display:block;font-family:'Inter',sans-serif;font-size:11px;letter-spacing:.14em;color:#8A6A2F;margin-top:5px;font-weight:500}
.nav__links{display:flex;align-items:center;gap:34px}
.nav__links a{font:500 14px 'Inter',sans-serif;color:#292522;text-decoration:none}
.nav__links a:hover{color:#8A6A2F}
.nav__links .nav__cta{background:#C5A46D;padding:12px 22px;letter-spacing:.12em;text-transform:uppercase;font-size:12px;font-weight:600}
.nav__links .nav__cta:hover{background:#B8935A;color:#292522}
.nav__burger{display:none;width:48px;height:48px;border:1px solid #C5A46D;background:#fff;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.nav__burger i{width:22px;height:2px;background:#641E2B;transition:transform .3s,opacity .3s}
.nav__burger.is-open i:nth-child(1){transform:translateY(7px) rotate(45deg)}
.nav__burger.is-open i:nth-child(2){opacity:0}
.nav__burger.is-open i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
@media(max-width:860px){
  :root{--nav-h:64px}
  .nav__logo{font-size:22px}
  .nav__burger{display:flex}
  .nav__links{display:none;position:absolute;top:var(--nav-h);left:0;right:0;background:#fff;flex-direction:column;align-items:stretch;gap:0;padding:8px 20px 24px;box-shadow:0 14px 24px rgba(41,37,34,.14)}
  .nav__links.is-open{display:flex}
  .nav__links a{padding:16px 0;border-bottom:1px solid #EFE6D4;font-size:16px}
  .nav__links .nav__cta{margin-top:16px;text-align:center;border:0}
}
```
Rules: the bar is `position:sticky; top:0` in normal flow, so it takes its own space above the hero (the hero starts below it, nothing sits under it). Height is `var(--nav-h)`: 76px on desktop, 64px at 860px and below. Logo text stays `Deva Mahal A/C` with `தேவா மஹால்` under it (or whatever the site config already uses).

## 5. Hero: clear video, small centred box
`Hero.jsx`
```jsx
import { useEffect, useRef, useState } from 'react';
import './hero.css';
import desktopVideo from '../assets/video/hero-desktop.mp4';
import mobileVideo from '../assets/video/hero-mobile.mp4';
import posterDesktop from '../assets/video/hero-poster.jpg';
import posterMobile from '../assets/video/hero-poster-mobile.jpg';

export default function Hero() {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const conn = navigator.connection;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Poster only: reduced motion, Data Saver, or 2G/3G
    if (!v || reduce || conn?.saveData || /(^|-)(2g|3g)$/.test(conn?.effectiveType || '')) return;

    const start = () => {
      v.src = matchMedia('(max-width:767px)').matches ? mobileVideo : desktopVideo;
      v.play().catch(() => {});
    };
    // Load the video only after the page and poster are done, so it never blocks first paint
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 600));
    document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });

    // Pause while off-screen or in a background tab (saves battery and CPU)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.1 });
    io.observe(v);
    const vis = () => (document.hidden ? v.pause() : v.play().catch(() => {}));
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  return (
    <section id="top" className="hero">
      <picture>
        <source media="(max-width:767px)" srcSet={posterMobile} />
        <img className="hero__media" src={posterDesktop} alt="" fetchpriority="high" decoding="async" />
      </picture>
      <video ref={ref} className={`hero__media hero__video ${ready ? 'is-ready' : ''}`}
        muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onCanPlay={() => setReady(true)} />
      <div className="hero__box">
        <h1>Where Beautiful Beginnings Become Timeless Memories.</h1>
        <p>A graceful venue for weddings and celebrations, where every ritual, reunion and toast is hosted with care.</p>
        <div className="hero__actions">
          <a className="hero__btn hero__btn--gold" href="#facilities">Explore Our Venue</a>
          <a className="hero__btn" href="#contact">Book a Visit</a>
        </div>
      </div>
    </section>
  );
}
```
`hero.css`
```css
.hero{position:relative;overflow:hidden;background:#3A1219;display:grid;place-items:center;
  height:calc(100vh - var(--nav-h));height:calc(100svh - var(--nav-h));min-height:460px;max-height:900px}
.hero__media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.hero__video{opacity:0;transition:opacity .8s ease}
.hero__video.is-ready{opacity:1}
/* no overlay on the video: it stays fully clear. Only the small box is tinted */
.hero__box{position:relative;z-index:1;box-sizing:border-box;width:min(660px,calc(100% - 32px));padding:28px 36px 30px;text-align:center;
  background:rgba(100,30,43,.86);color:#FAF7F0}
.hero__box h1{font:500 clamp(24px,2.9vw,36px)/1.2 'Cormorant Garamond',serif;letter-spacing:.01em;margin:0 0 12px}
.hero__box p{font:400 clamp(13px,1.4vw,15px)/1.5 'Inter',sans-serif;margin:0 0 20px;color:#EFE6D4}
.hero__actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.hero__btn{display:inline-block;background:#fff;color:#292522;padding:11px 22px;font:600 12px 'Inter',sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;border:1px solid #fff;transition:background .2s,color .2s}
.hero__btn--gold{background:#C5A46D;border-color:#C5A46D}
.hero__btn:hover{background:#C5A46D;border-color:#C5A46D}
.hero__btn:focus-visible{outline:2px solid #C5A46D;outline-offset:3px}
@media(max-width:767px){
  .hero{min-height:420px;max-height:none}
  .hero__box{padding:22px 20px 26px}
  .hero__media{object-position:45% 50%}
}
```
Wire-up:
- Render `<Navbar />` immediately followed by `<Hero />`, and keep the hero `id='top'`.
- **Delete** the old hero's top padding/margin that existed to clear a transparent navbar, the old overlay/tint layers, the old large left-aligned headline styles, the small label above the headline, and the old scroll-down indicator. They are replaced by the box.
- Do not put any `background`, `filter`, `opacity` or overlay pseudo-element on `.hero__video` or its wrapper. The only tinted element in the hero is `.hero__box`.
- Keep the existing copy exactly. If the project's copy differs from the text in `Hero.jsx`, use the project's text. To get the Vijay-style single-button look, remove the first button and keep `Book a Visit`.

## 6. Sizing targets (check these)
| Item | Desktop (1440 wide) | Mobile (390 wide) |
|---|---|---|
| Navbar height | 76px, white, 1px line plus soft shadow | 64px, white |
| Hero height | viewport height minus navbar (min 460px, max 900px) | viewport height minus navbar (min 420px) |
| Text box width | up to 660px, centred | full width minus 32px, centred |
| Heading size | about 36px | about 24px |
| Description | 15px | 13px |
| Buttons | 12px text, 11px by 22px padding, side by side | wrap to two rows if needed |

The box must never cover more than about 45 percent of the hero height on desktop, so the Mahal stays visible.

## 7. Performance rules (already coded, do not weaken)
- The poster `<img>` is the first thing painted (`fetchpriority='high'`). The video element has `preload='none'` and no `src` until the window `load` event plus an idle moment.
- The mobile file loads at 767px and below. Visitors with Data Saver, 2G/3G or reduced motion get the poster image only.
- The video is muted, looped, `playsInline`, and pauses when off-screen or when the tab is hidden.
- It fades in only after `canplay`, so there is no flash of black.
- Add `<meta name='theme-color' content='#ffffff'>` to `index.html`. Optionally add a preload for the desktop poster with `media='(min-width:768px)'`.
- Serve the mp4 files with the host's default caching (Vercel and Netlify do this automatically). Do not autoplay audio.

## 8. Do not
- Do not edit About, Facilities, Events, Gallery, Why Choose Us, Testimonials, Contact, Final CTA or Footer, and do not change colours, fonts or tokens.
- Do not add libraries (no video or animation packages).
- Do not stretch or distort the video (`object-fit:cover` only).
- Do not add an overlay "to improve readability": the box already handles contrast.
- Do not change the page's anchor ids. Keep `scroll-padding-top:var(--nav-h)` on `html` so section jumps are not hidden under the sticky navbar.

## 9. Acceptance checklist
1. `npm run dev` and `npm run build` both pass with no console errors.
2. Desktop: white navbar on top, video fully clear below it, small centred burgundy box, no horizontal scroll.
3. Mobile (360, 390, 768 widths): hamburger opens a white panel, the box is centred and readable, mobile video is used.
4. DevTools Network (Slow 4G throttling): the page and poster load first, the mp4 request starts only after `load`, and the video fades in without freezing scrolling.
5. DevTools with Data Saver or reduced motion on: no mp4 request at all, poster only.
6. Scrolling past the hero pauses the video; clicking nav links lands each section below the navbar, not under it.
7. A Lighthouse mobile run shows no drop in Performance score compared with the previous hero.
8. `git diff` touches only the navbar, hero, their CSS, `index.html` (theme colour) and the new asset files.