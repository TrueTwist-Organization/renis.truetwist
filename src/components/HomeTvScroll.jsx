import React, { useEffect, useRef, useCallback } from 'react';
import { useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import retroComputer from '../assets/retro-computer.png';
import { useGsapLenis } from '../hooks/useGsapLenis';
import './HomeTvScroll.css';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_COUNT = 5;
const ZOOM_DUR = 1.1;

function getScreenRect(device) {
  const r = device.getBoundingClientRect();
  return {
    top: r.top + r.height * 0.112,
    left: r.left + r.width * 0.202,
    width: r.width * 0.396,
    height: r.height * 0.238,
  };
}

function getFullScreenRect() {
  return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
}

function syncSlides(viewport, inner) {
  const slides = inner?.querySelectorAll('.home-tv-slide') ?? [];
  if (!viewport || !inner || slides.length === 0) return 0;

  const h = window.innerHeight;
  inner.style.setProperty('--home-tv-slide-h', `${h}px`);
  slides.forEach((slide) => {
    slide.style.height = `${h}px`;
    slide.style.minHeight = `${h}px`;
  });

  return (slides.length - 1) * h;
}

function ScrollHint({ stageRef, hintRef }) {
  useEffect(() => {
    const stage = stageRef.current;
    const hint = hintRef.current;
    if (!stage || !hint) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const fade = self.progress < 0.07 ? 1 - self.progress / 0.07 : 0;
          gsap.set(hint, { opacity: fade });
        },
      });
    }, stage);

    return () => ctx.revert();
  }, [stageRef, hintRef]);

  return (
    <div ref={hintRef} className="home-tv-scroll-hint" aria-hidden>
      <p>Scroll — sections open inside the screen</p>
      <span />
    </div>
  );
}

function HomeTvScrollActive({ intro, screenContent, onSequenceEnd }) {
  const lenis = useLenis();
  useGsapLenis(lenis);

  const stageRef = useRef(null);
  const pinRef = useRef(null);
  const introRef = useRef(null);
  const deviceRef = useRef(null);
  const viewportRef = useRef(null);
  const innerRef = useRef(null);
  const hintRef = useRef(null);

  const endSequence = useCallback(() => {
    const viewport = viewportRef.current;
    if (viewport) {
      gsap.set(viewport, { visibility: 'hidden', pointerEvents: 'none' });
      viewport.classList.remove('is-screen-active');
    }
    onSequenceEnd?.(true);
  }, [onSequenceEnd]);

  useEffect(() => {
    const stage = stageRef.current;
    const pin = pinRef.current;
    const introEl = introRef.current;
    const device = deviceRef.current;
    const viewport = viewportRef.current;
    const inner = innerRef.current;

    if (!stage || !pin || !introEl || !device || !viewport || !inner) return undefined;

    gsap.set(viewport, { visibility: 'hidden', opacity: 1 });

    const slideTravel = () => syncSlides(viewport, inner);
    const scrollDistance = () => {
      const travel = slideTravel();
      return Math.round(window.innerHeight * 0.5 + ZOOM_DUR * window.innerHeight * 0.35 + travel);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${scrollDistance()}`,
          pin: pin,
          pinSpacing: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 0,
          onLeave: endSequence,
          onEnterBack: () => {
            onSequenceEnd?.(false);
            gsap.set(viewport, { visibility: 'visible' });
            viewport.classList.add('is-screen-active');
          },
          onLeaveBack: () => onSequenceEnd?.(false),
        },
      });

      tl.set(pin, { backgroundColor: 'var(--bg-white)' }, 0);

      tl.to(introEl, { opacity: 0, y: -30, duration: 0.5 }, 0.02);
      tl.set(introEl, { visibility: 'hidden' }, 0.48);

      tl.to(
        device,
        {
          scale: 5.2,
          opacity: 0,
          duration: ZOOM_DUR,
          x: () => {
            const r = device.getBoundingClientRect();
            return window.innerWidth * 0.5 - (r.left + r.width * 0.405);
          },
          y: () => {
            const r = device.getBoundingClientRect();
            return window.innerHeight * 0.44 - (r.top + r.height * 0.225);
          },
          transformOrigin: '40.5% 22.5%',
        },
        0.06,
      );

      tl.set(viewport, { visibility: 'visible' }, ZOOM_DUR * 0.55);
      tl.fromTo(
        viewport,
        {
          top: () => getScreenRect(device).top,
          left: () => getScreenRect(device).left,
          width: () => getScreenRect(device).width,
          height: () => getScreenRect(device).height,
          borderRadius: 5,
        },
        {
          ...getFullScreenRect(),
          borderRadius: 0,
          duration: ZOOM_DUR * 0.5,
        },
        ZOOM_DUR * 0.55,
      );

      tl.call(() => {
        viewport.classList.add('is-screen-active');
        slideTravel();
        ScrollTrigger.refresh();
      }, null, ZOOM_DUR);

      tl.fromTo(
        inner,
        { y: 0 },
        { y: () => -slideTravel(), duration: SLIDE_COUNT * 1.05 },
        ZOOM_DUR + 0.05,
      );
    }, stage);

    const refresh = () => {
      slideTravel();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', refresh);
    const img = new Image();
    img.src = retroComputer;
    img.onload = refresh;
    const t1 = setTimeout(refresh, 400);
    const t2 = setTimeout(refresh, 1200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', refresh);
      ctx.revert();
      gsap.set(viewport, { clearProps: 'all' });
    };
  }, [lenis, endSequence, onSequenceEnd]);

  return (
    <div className="home-tv-experience">
      <section ref={stageRef} className="home-tv-scroll-stage hero" aria-label="Hero">
        <ScrollHint stageRef={stageRef} hintRef={hintRef} />

        <div ref={pinRef} className="home-tv-scroll-pin">
          <div className="hero-energy-streaks" aria-hidden>
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`hero-energy-streak hero-energy-streak--${i + 1}`} />
            ))}
          </div>

          <div className="container hero-content hero-content--split home-tv-scroll-layout">
            <div ref={introRef} className="hero-text home-tv-scroll-intro">
              {intro}
            </div>

            <div className="hero-visual home-tv-scroll-visual">
              <div ref={deviceRef} className="home-tv-scroll-device">
                <img
                  src={retroComputer}
                  alt=""
                  className="hero-retro-computer home-tv-scroll-computer"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div ref={viewportRef} className="home-tv-screen" aria-hidden>
        <div ref={innerRef} className="home-tv-screen__track">
          {screenContent}
        </div>
      </div>
    </div>
  );
}

export function HomeTvScroll({
  intro,
  screenContent,
  enabled = true,
  onSequenceEnd,
}) {
  if (!enabled) {
    return (
      <section className="hero">
        <div className="hero-energy-streaks" aria-hidden>
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`hero-energy-streak hero-energy-streak--${i + 1}`} />
          ))}
        </div>
        <div className="container hero-content hero-content--split">
          <div className="hero-text">{intro}</div>
          <div className="hero-visual home-tv-scroll-fallback-visual">
            <img src={retroComputer} alt="Retro Computer" className="hero-retro-computer" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <HomeTvScrollActive
      intro={intro}
      screenContent={screenContent}
      onSequenceEnd={onSequenceEnd}
    />
  );
}

export default HomeTvScroll;
