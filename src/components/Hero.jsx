import { useEffect, useRef, useState } from 'react';
import './Hero.css';
import desktopVideo from '../assets/video/hero-desktop.mp4';
import mobileVideo from '../assets/video/hero-mobile.mp4';
import posterDesktop from '../assets/video/hero-poster.jpg';
import posterMobile from '../assets/video/hero-poster-mobile.jpg';

export default function Hero() {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  const setHighPriority = (node) => {
    if (node) {
      node.setAttribute('fetchpriority', 'high');
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    const wrap = wrapRef.current;
    const conn = navigator.connection;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Poster only: reduced motion, Data Saver, or slow 2G
    if (!v || !wrap || reduce || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || '')) {
      return undefined;
    }

    let cancelled = false;
    let isInView = true;
    let idleId = null;
    let timeoutId = null;
    let retryTimer = null;
    let pauseRetries = 0;
    const MAX_PAUSE_RETRIES = 4;

    const ensureMutedPlaybackProps = () => {
      v.defaultMuted = true;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
    };

    const tryPlay = () => {
      if (cancelled || !v.src || !isInView || document.hidden) return;
      ensureMutedPlaybackProps();
      const promise = v.play();
      if (promise && typeof promise.catch === 'function') {
        promise
          .then(() => {
            pauseRetries = 0;
            setReady(true);
          })
          .catch(() => {});
      }
    };

    const start = () => {
      if (cancelled) return;
      const targetSrc = window.matchMedia('(max-width:767px)').matches ? mobileVideo : desktopVideo;
      ensureMutedPlaybackProps();
      // Buffer smoothly so the short loop never stalls or pauses mid-playback
      v.preload = 'auto';
      if (v.getAttribute('src') !== targetSrc) {
        v.src = targetSrc;
        v.load();
      }
      tryPlay();
    };

    // Load the video only after the page and poster are done, so it never blocks first paint
    const idle = () => {
      if (cancelled) return;
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(start, { timeout: 1200 });
      } else {
        timeoutId = window.setTimeout(start, 300);
      }
    };

    if (document.readyState === 'complete') {
      idle();
    } else {
      window.addEventListener('load', idle, { once: true });
    }

    // Resume whenever the video enters/stays near viewport; only pause when completely off-screen
    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) {
          tryPlay();
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0, rootMargin: '120px 0px' }
    );
    io.observe(wrap);

    const onVisibilityChange = () => {
      if (document.hidden) {
        v.pause();
      } else {
        pauseRetries = 0;
        tryPlay();
      }
    };

    // Guard against browsers unexpectedly pausing, stalling, or stopping at loop end
    const scheduleResume = () => {
      if (cancelled || document.hidden || !isInView || !v.src) return;
      if (pauseRetries >= MAX_PAUSE_RETRIES) return;
      window.clearTimeout(retryTimer);
      retryTimer = window.setTimeout(() => {
        if (!cancelled && v.paused && isInView && !document.hidden) {
          pauseRetries += 1;
          tryPlay();
        }
      }, 250);
    };

    const onEnded = () => {
      if (cancelled) return;
      v.currentTime = 0;
      tryPlay();
    };

    const onPlaying = () => {
      pauseRetries = 0;
      setReady(true);
    };

    const onFirstGesture = () => {
      pauseRetries = 0;
      if (v.src && v.paused) {
        tryPlay();
      }
    };

    v.addEventListener('pause', scheduleResume);
    v.addEventListener('stalled', scheduleResume);
    v.addEventListener('waiting', scheduleResume);
    v.addEventListener('ended', onEnded);
    v.addEventListener('playing', onPlaying);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('touchstart', onFirstGesture, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', idle);
      window.clearTimeout(retryTimer);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      io.disconnect();
      v.removeEventListener('pause', scheduleResume);
      v.removeEventListener('stalled', scheduleResume);
      v.removeEventListener('waiting', scheduleResume);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('playing', onPlaying);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div ref={wrapRef} className="hero__media-wrap">
        <picture>
          <source media="(max-width:767px)" srcSet={posterMobile} />
          <img
            ref={setHighPriority}
            className="hero__media"
            src={posterDesktop}
            alt=""
            decoding="async"
          />
        </picture>

        <video
          ref={videoRef}
          className={`hero__media hero__video ${ready ? 'is-ready' : ''}`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setReady(true)}
          onCanPlay={() => setReady(true)}
        />
      </div>

      <div className="hero__box">
        <h1>Where Beautiful Beginnings Become Timeless Memories.</h1>
        <p>
          Deva Thirumana Mahal A/C in Jayankondam, Ariyalur — a graceful wedding
          venue where every ritual, reunion and celebration is hosted with care.
        </p>
        <div className="hero__actions">
          <a className="hero__btn hero__btn--gold" href="#facilities">
            Explore Our Venue
          </a>
          <a className="hero__btn" href="#contact">
            Book a Visit
          </a>
        </div>
      </div>
    </section>
  );
}
