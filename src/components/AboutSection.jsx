import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

function DiagonalWhiteBands() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, #000 0%, #000 92%, rgba(0,0,0,0.45) 97%, transparent 100%)',
        maskImage:
          'linear-gradient(to bottom, #000 0%, #000 92%, rgba(0,0,0,0.45) 97%, transparent 100%)',
      }}
    >
      {/* 3 descending parallel white stripes: Left > Middle (between containers) > Right */}
      <polygon className="about-stripe-reveal" fill="#FFFFFF" points="834,230 1074,230 860,900 620,900" />
      <polygon className="about-stripe-reveal" fill="#FFFFFF" points="1085,305 1285,305 1095,900 895,900" />
      <polygon className="about-stripe-reveal" fill="#FFFFFF" points="1222,615 1382,615 1290,900 1130,900" />
    </svg>
  );
}

function WhatsAppBadge() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-[24px] w-[24px] shrink-0 lg:h-[28px] lg:w-[28px] xl:h-[30px] xl:w-[30px]"
      >
        <defs>
          <linearGradient id="wa-badge-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5AF06B" />
            <stop offset="100%" stopColor="#25D366" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="29" height="29" rx="7.5" fill="url(#wa-badge-grad)" />
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 5.8c-5.6 0-10.1 4.5-10.1 10.05 0 1.94.56 3.81 1.61 5.44l-1.3 4.78 4.91-1.29a10.05 10.05 0 0 0 4.88 1.23c5.6 0 10.1-4.5 10.1-10.05S21.6 5.8 16 5.8Zm0 18.31c-1.48 0-2.92-.4-4.19-1.15l-.3-.18-2.91.77.77-2.84-.19-.31a8.18 8.18 0 0 1-1.29-4.44c0-4.5 3.69-8.15 8.21-8.15s8.21 3.65 8.21 8.15-3.69 8.15-8.21 8.15Zm4.5-6.13c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.21-.73-.65-1.22-1.46-1.37-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.47-.41-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.66 4.24 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.14-1.17-.06-.1-.23-.17-.48-.29Z"
        />
      </svg>
      <span className="hidden font-sans text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-[#111827] md:inline lg:text-[17px] xl:text-[18px]">
        WhatsApp
      </span>
    </span>
  );
}

function InstagramBadge() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-[24px] w-[24px] shrink-0 lg:h-[28px] lg:w-[28px] xl:h-[30px] xl:w-[30px]"
      >
        <defs>
          <radialGradient id="ig-badge-grad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FDF497" />
            <stop offset="5%" stopColor="#FDF497" />
            <stop offset="45%" stopColor="#FD5949" />
            <stop offset="60%" stopColor="#D6249F" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect x="1.5" y="1.5" width="29" height="29" rx="7.5" fill="url(#ig-badge-grad)" />
        <rect
          x="6.8"
          y="6.8"
          width="18.4"
          height="18.4"
          rx="5.1"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle
          cx="16"
          cy="16"
          r="4.4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
        />
        <circle cx="21.7" cy="10.3" r="1.4" fill="#FFFFFF" />
      </svg>
      <span className="hidden font-sans text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-[#111827] md:inline lg:text-[17px] xl:text-[18px]">
        Instagram
      </span>
    </span>
  );
}

function FacebookBadge() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[24px] w-[24px] shrink-0 lg:h-[28px] lg:w-[28px] xl:h-[30px] xl:w-[30px]"
      >
        <circle cx="12" cy="12" r="10.8" fill="#FFFFFF" />
        <path
          fill="#0866FF"
          d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
        />
      </svg>
      <span className="hidden font-sans text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-[#111827] md:inline lg:text-[17px] xl:text-[18px]">
        Facebook
      </span>
    </span>
  );
}

function LinkedInBadge() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[24px] w-[24px] shrink-0 lg:h-[28px] lg:w-[28px] xl:h-[30px] xl:w-[30px]"
      >
        <rect x="0.5" y="0.5" width="23" height="23" rx="4.5" fill="#FFFFFF" />
        <path
          fill="#0A66C2"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        />
      </svg>
      <span className="hidden font-sans text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-[#111827] md:inline lg:text-[17px] xl:text-[18px]">
        LinkedIn
      </span>
    </span>
  );
}

function XBadge() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[6px] bg-[#111827] text-white lg:h-[28px] lg:w-[28px] xl:h-[30px] xl:w-[30px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-[14px] w-[14px] lg:h-[16px] lg:w-[16px]"
          fill="currentColor"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </span>
      <span className="hidden font-sans text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-[#111827] md:inline lg:text-[17px] xl:text-[18px]">
        X
      </span>
    </span>
  );
}

const SOCIAL_ITEMS = [
  { name: 'WhatsApp', href: '#contact', render: () => <WhatsAppBadge /> },
  { name: 'Instagram', href: '#contact', render: () => <InstagramBadge /> },
  { name: 'Facebook', href: '#contact', render: () => <FacebookBadge /> },
  { name: 'LinkedIn', href: '#contact', render: () => <LinkedInBadge /> },
  { name: 'X', href: '#contact', render: () => <XBadge /> },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const seamVeilRef = useRef(null);
  const scrollRigRef = useRef(null);
  const containersRef = useRef(null);
  const jiggleRigRef = useRef(null);
  const lastJiggleAtRef = useRef(0);
  const jiggleTlRef = useRef(null);

  const playContainerJiggle = useCallback(() => {
    const target = jiggleRigRef.current;
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const now = performance.now();
    if (now - lastJiggleAtRef.current < 450) return;
    lastJiggleAtRef.current = now;

    if (jiggleTlRef.current) {
      jiggleTlRef.current.kill();
    }

    const tl = gsap.timeline({
      defaults: { overwrite: 'auto' },
    });

    // Independent hover jiggle layered cleanly over continuous pendulum swing
    tl.fromTo(
      target,
      { y: 0, rotation: 0 },
      { y: 16, rotation: 1.5, duration: 0.16, ease: 'power2.out' }
    )
      .to(target, {
        y: -9,
        rotation: -1.1,
        duration: 0.18,
        ease: 'power2.inOut',
      })
      .to(target, {
        y: 6,
        rotation: 0.65,
        duration: 0.16,
        ease: 'sine.inOut',
      })
      .to(target, {
        y: -3,
        rotation: -0.35,
        duration: 0.15,
        ease: 'sine.inOut',
      })
      .to(target, {
        y: 1.5,
        rotation: 0.15,
        duration: 0.13,
        ease: 'sine.inOut',
      })
      .to(target, {
        y: 0,
        rotation: 0,
        duration: 0.15,
        ease: 'power2.out',
      });

    jiggleTlRef.current = tl;
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const scrollEl = scrollRigRef.current;
    const rigTarget = containersRef.current;
    const jiggleTarget = jiggleRigRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(
        sectionEl.querySelectorAll('.about-head-reveal, .about-copy-reveal'),
        { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
      );
      gsap.set(sectionEl.querySelectorAll('.about-bar-reveal'), {
        scaleY: 1,
        opacity: 1,
      });
      gsap.set(sectionEl.querySelectorAll('.about-social-reveal'), {
        opacity: 1,
        y: 0,
      });
      gsap.set(sectionEl.querySelectorAll('.about-plane-reveal'), {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      });
      if (scrollEl) gsap.set(scrollEl, { y: 0 });
      if (rigTarget) gsap.set(rigTarget, { x: 0, y: 0, rotation: 0 });
      if (jiggleTarget) gsap.set(jiggleTarget, { y: 0, rotation: 0 });
      if (seamVeilRef.current) gsap.set(seamVeilRef.current, { opacity: 0 });
      return undefined;
    }

    // Lively continuous crane-cable pendulum swing (left-right)
    let swingTween = null;
    if (rigTarget) {
      swingTween = gsap.fromTo(
        rigTarget,
        { rotation: -2.0, x: -6 },
        {
          rotation: 2.0,
          x: 6,
          duration: 2.35,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        }
      );
    }

    // Frame-locked 1:1 scroll-linked descent (zero trailing tween lag)
    let rafId = 0;

    const applyScrollDescent = () => {
      rafId = 0;
      if (!scrollEl || !sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startOffset = window.innerWidth >= 1024 ? -210 : 0;
      const raw = (vh - rect.top) / (vh * 0.72);
      const progress = Math.max(0, Math.min(1, raw));
      const targetY = startOffset * (1 - progress);
      gsap.set(scrollEl, { y: targetY });

      // Smoothly melt across the Hero->About seam while scrolling, then reveal pure royal blue under fixed white logo
      if (seamVeilRef.current) {
        const veilOpacity = Math.max(0, Math.min(1, (rect.top - 16) / 56));
        gsap.set(seamVeilRef.current, { opacity: veilOpacity });
      }
    };

    applyScrollDescent();
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyScrollDescent);
      }
    };
    const onResize = () => applyScrollDescent();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const aboutEase = CustomEase.create('about-editorial', '0.16, 1, 0.28, 1');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 76%',
          end: 'bottom 20%',
          toggleActions: 'restart reverse restart reverse',
        },
      });

      tl.fromTo(
        '.about-map-reveal',
        { scale: 1.07, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          ease: aboutEase,
          clearProps: 'transform',
        },
        0
      )
        .fromTo(
          '.about-stripe-reveal',
          { yPercent: 24, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.11,
            ease: aboutEase,
            clearProps: 'transform',
          },
          0.08
        )
        .fromTo(
          '.about-head-reveal',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 18, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: aboutEase,
            clearProps: 'clipPath,transform',
          },
          0.04
        )
        .fromTo(
          '.about-dot-reveal',
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: 'back.out(2.4)',
            clearProps: 'transform',
          },
          0.32
        )
        .fromTo(
          '.about-rule-reveal',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.62,
            ease: aboutEase,
            clearProps: 'transform',
          },
          0.2
        )
        .fromTo(
          '.about-bar-reveal',
          { scaleY: 0, opacity: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.7,
            ease: aboutEase,
            clearProps: 'transform',
          },
          0.16
        )
        .fromTo(
          '.about-copy-reveal',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 14, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.64,
            stagger: 0.1,
            ease: aboutEase,
            clearProps: 'clipPath,transform',
          },
          0.2
        )
        .fromTo(
          '.about-plane-reveal',
          { x: 90, y: 38, scale: 0.9, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: aboutEase,
            clearProps: 'transform',
          },
          0.16
        )
        .fromTo(
          '.about-social-reveal',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            ease: aboutEase,
            clearProps: 'transform',
          },
          0.32
        )
        .fromTo(
          '.about-social-item',
          { y: 12, scale: 0.85, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.065,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
          },
          0.4
        );
    }, sectionEl);

    return () => {
      ctx.revert();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (swingTween) swingTween.kill();
      if (jiggleTlRef.current) jiggleTlRef.current.kill();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#0056DB] text-white lg:isolate lg:overflow-hidden"
      style={{
        background:
          'linear-gradient(140deg, #0862E6 0%, #0056DB 52%, #0046B8 100%)',
      }}
    >
      {/* Smooth Atmospheric Horizon Veil (Dissolves Seam Line While Scrolling, Fades Clean Under Header Logo) */}
      <div
        ref={seamVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[2px] z-0 h-28 md:h-40 lg:h-44"
      >
        <div
          className="hidden h-full w-full md:block"
          style={{
            background:
              'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 23%, #EFF8FE 37%, #B3DEF8 46%, #4897E7 54%, #2B8AE6 58%, #0760E3 72%, #0760E3 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.62) 32%, rgba(0,0,0,0.2) 68%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.62) 32%, rgba(0,0,0,0.2) 68%, rgba(0,0,0,0) 100%)',
          }}
        />
        <div
          className="h-full w-full md:hidden"
          style={{
            background:
              'linear-gradient(to bottom, #0056DB 0%, rgba(0, 86, 219, 0.55) 45%, rgba(0, 86, 219, 0) 100%)',
          }}
        />
      </div>

      {/* Transparent World Map SVG Background */}
      <img
        src="/images/about-world-map.svg"
        alt=""
        aria-hidden="true"
        className="about-map-reveal pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      {/* Three Slanted White Geometric Stripes on Lower-Right */}
      <DiagonalWhiteBands />

      {/* Mobile Bottom-Only White Geometric Corner (Never Behind White Text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[128px] -z-0 bg-white/95 lg:hidden"
        style={{
          clipPath: 'polygon(34% 28%, 100% 0%, 100% 100%, 0% 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, #000 0%, #000 68%, transparent 100%)',
        }}
      />

      {/* Air Freight Cargo Plane: Positioned Vertically Above the Hanging Containers */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[25] ml-auto mr-2 mt-3 w-[82%] max-w-[390px] sm:mr-6 sm:mt-4 sm:w-[78%] sm:max-w-[460px] md:mx-auto md:w-[78%] md:max-w-[580px] lg:absolute lg:inset-auto lg:left-auto lg:right-[2.5%] lg:top-[4.5%] lg:z-[15] lg:m-0 lg:w-[49%] lg:max-w-[710px] xl:right-[3%] xl:top-[5%] xl:w-[50%] xl:max-w-[730px]"
      >
        <img
          src="/images/about-plane.png"
          alt=""
          className="about-plane-reveal h-auto w-full select-none object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.34)]"
        />
      </div>

      {/* Scroll-Driven Lowering -> Continuous Crane Swing -> Hover Jiggle (Below Plane) */}
      <div
        ref={scrollRigRef}
        className="pointer-events-none relative z-20 -ml-[2%] -mt-[3.5rem] w-[104%] max-w-[500px] will-change-transform sm:mx-auto sm:-mt-[4.25rem] sm:w-[90%] sm:max-w-[560px] md:-ml-[3%] md:-mt-[7rem] md:mr-0 md:w-[104%] md:max-w-[800px] lg:absolute lg:z-10 lg:mx-0 lg:ml-0 lg:right-[0.5%] lg:top-[16.5%] lg:mt-0 lg:w-[53%] lg:max-w-[780px] xl:right-[1%] xl:top-[20.5%] xl:w-[55.5%] xl:max-w-[830px]"
      >
        <div
          ref={containersRef}
          style={{ transformOrigin: '52% -20%' }}
          className="relative w-full will-change-transform"
        >
          <div
            ref={jiggleRigRef}
            style={{ transformOrigin: '52% 0%' }}
            className="relative w-full will-change-transform"
          >
            {/* Mobile Compact Hoist Cables Running Behind Plane to Hero Card */}
            <svg
              aria-hidden="true"
              viewBox="0 -490 986 670"
              className="pointer-events-none absolute inset-x-0 top-[-69.90%] z-0 h-auto w-full md:hidden"
              fill="none"
            >
              <defs>
                <linearGradient id="mobile-cable-shadow-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.34" />
                </linearGradient>
                <linearGradient id="mobile-cable-metal-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.88" />
                  <stop offset="65%" stopColor="#CBD5E1" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              <g stroke="url(#mobile-cable-shadow-grad)" strokeWidth="2.1" strokeLinecap="round">
                <line x1="364" y1="-490" x2="328" y2="171" />
                <line x1="369" y1="-490" x2="333" y2="171" />
                <line x1="380" y1="-490" x2="344" y2="171" />
                <line x1="385" y1="-490" x2="349" y2="171" />
                <line x1="607" y1="-490" x2="644" y2="168" />
                <line x1="612" y1="-490" x2="649" y2="168" />
                <line x1="624" y1="-490" x2="661" y2="168" />
                <line x1="629" y1="-490" x2="666" y2="168" />
              </g>

              <g stroke="url(#mobile-cable-metal-grad)" strokeWidth="1.05" strokeLinecap="round">
                <line x1="364" y1="-490" x2="328" y2="171" />
                <line x1="369" y1="-490" x2="333" y2="171" />
                <line x1="380" y1="-490" x2="344" y2="171" />
                <line x1="385" y1="-490" x2="349" y2="171" />
                <line x1="607" y1="-490" x2="644" y2="168" />
                <line x1="612" y1="-490" x2="649" y2="168" />
                <line x1="624" y1="-490" x2="661" y2="168" />
                <line x1="629" y1="-490" x2="666" y2="168" />
              </g>
            </svg>

            {/* Tablet Hoist Cables Anchored Cleanly Behind Hero Feature Strip */}
            <svg
              aria-hidden="true"
              viewBox="0 -220 986 400"
              className="pointer-events-none absolute inset-x-0 top-[-31.38%] z-0 hidden h-auto w-full md:block lg:hidden"
              fill="none"
            >
              <defs>
                <linearGradient id="tablet-cable-shadow-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.34" />
                </linearGradient>
                <linearGradient id="tablet-cable-metal-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.88" />
                  <stop offset="65%" stopColor="#CBD5E1" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              <g stroke="url(#tablet-cable-shadow-grad)" strokeWidth="2.1" strokeLinecap="round">
                <line x1="349" y1="-220" x2="328" y2="171" />
                <line x1="354" y1="-220" x2="333" y2="171" />
                <line x1="365" y1="-220" x2="344" y2="171" />
                <line x1="370" y1="-220" x2="349" y2="171" />
                <line x1="623" y1="-220" x2="644" y2="168" />
                <line x1="628" y1="-220" x2="649" y2="168" />
                <line x1="640" y1="-220" x2="661" y2="168" />
                <line x1="645" y1="-220" x2="666" y2="168" />
              </g>

              <g stroke="url(#tablet-cable-metal-grad)" strokeWidth="1.05" strokeLinecap="round">
                <line x1="349" y1="-220" x2="328" y2="171" />
                <line x1="354" y1="-220" x2="333" y2="171" />
                <line x1="365" y1="-220" x2="344" y2="171" />
                <line x1="370" y1="-220" x2="349" y2="171" />
                <line x1="623" y1="-220" x2="644" y2="168" />
                <line x1="628" y1="-220" x2="649" y2="168" />
                <line x1="640" y1="-220" x2="661" y2="168" />
                <line x1="645" y1="-220" x2="666" y2="168" />
              </g>
            </svg>

            {/* Desktop Crisp Metallic Steel Hoist Cables Running Behind Plane Into Pulley Sheaves */}
            <svg
              aria-hidden="true"
              viewBox="0 -450 986 630"
              className="pointer-events-none absolute inset-x-0 top-[-64.19%] z-0 hidden h-auto w-full lg:block"
              fill="none"
            >
              <defs>
                <linearGradient id="cable-shadow-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F172A" stopOpacity="0.16" />
                  <stop offset="28%" stopColor="#0F172A" stopOpacity="0.26" />
                  <stop offset="60%" stopColor="#0F172A" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.36" />
                </linearGradient>
                <linearGradient id="cable-metal-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.48" />
                  <stop offset="28%" stopColor="#E2E8F0" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#CBD5E1" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              {/* Subtle Steel Depth Edge */}
              <g stroke="url(#cable-shadow-grad)" strokeWidth="2.1" strokeLinecap="round">
                <line x1="358" y1="-450" x2="328" y2="171" />
                <line x1="363" y1="-450" x2="333" y2="171" />
                <line x1="374" y1="-450" x2="344" y2="171" />
                <line x1="379" y1="-450" x2="349" y2="171" />
                <line x1="611" y1="-450" x2="644" y2="168" />
                <line x1="616" y1="-450" x2="649" y2="168" />
                <line x1="628" y1="-450" x2="661" y2="168" />
                <line x1="633" y1="-450" x2="666" y2="168" />
              </g>

              {/* Gleaming Braided Steel Core */}
              <g stroke="url(#cable-metal-grad)" strokeWidth="1.05" strokeLinecap="round">
                <line x1="358" y1="-450" x2="328" y2="171" />
                <line x1="363" y1="-450" x2="333" y2="171" />
                <line x1="374" y1="-450" x2="344" y2="171" />
                <line x1="379" y1="-450" x2="349" y2="171" />
                <line x1="611" y1="-450" x2="644" y2="168" />
                <line x1="616" y1="-450" x2="649" y2="168" />
                <line x1="628" y1="-450" x2="661" y2="168" />
                <line x1="633" y1="-450" x2="666" y2="168" />
              </g>
            </svg>

            <img
              src="/images/about-containers.png"
              alt="Crane hoisting two red shipping containers"
              className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[-8px_14px_14px_rgba(0,0,0,0.34)]"
            />

            {/* Precision Hover Hitboxes Fitted to Both Containers & Pulleys */}
            <svg
              aria-hidden="true"
              viewBox="0 0 986 701"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            >
              <g
                onMouseEnter={playContainerJiggle}
                onTouchStart={playContainerJiggle}
                className="pointer-events-auto cursor-pointer"
                fill="transparent"
              >
                <polygon points="58,510 85,295 225,245 320,215 322,162 358,162 360,215 538,378 465,570" />
                <polygon points="472,380 638,215 640,158 678,158 680,215 768,248 982,340 978,582 638,636 474,612" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content Container (Pointer-Events-None So Right Containers Receive Hover) */}
      <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[92rem] flex-1 flex-col justify-between px-4 pb-10 pt-4 sm:px-6 sm:pb-12 sm:pt-6 lg:z-20 lg:px-8 lg:pb-5 lg:pt-16 xl:pl-[4.75rem] xl:pr-14 xl:pt-20">
        {/* Constrained Left Copy Column Clear of Containers & White Stripes */}
        <div className="pointer-events-auto my-auto w-full max-w-[500px] py-2 lg:my-auto lg:w-[37%] lg:max-w-[26.5rem] lg:py-2 xl:w-[36%] xl:max-w-[28rem]">
          {/* About US Heading with Dot and White Rule */}
          <div className="about-head-reveal">
            <h2
              id="about-heading"
              className="inline-flex items-baseline font-sans font-extrabold leading-none tracking-[-0.025em] text-white"
              style={{
                fontSize: 'clamp(3rem, 2.2rem + 3vw, 4.75rem)',
              }}
            >
              <span>About Us</span>
              <span
                aria-hidden="true"
                className="about-dot-reveal ml-1.5 inline-block h-[0.23em] w-[0.23em] rounded-full bg-white"
              />
            </h2>
            <div
              aria-hidden="true"
              className="about-rule-reveal mt-2.5 h-[3.5px] w-24 bg-white sm:w-28"
            />
          </div>

          {/* Left Terracotta/Copper Vertical Bar + Three About Paragraphs */}
          <div className="mt-6 flex items-stretch gap-4 sm:mt-8 sm:gap-6">
            <div
              aria-hidden="true"
              className="about-bar-reveal w-[9px] shrink-0 bg-[#A8612D] sm:w-[10px]"
            />

            <div className="space-y-3 text-[0.9375rem] leading-[1.48] text-white/95 sm:space-y-5 sm:text-[1.02rem] xl:text-[1.0625rem]">
              <p className="about-copy-reveal">
                Setuvane International LLP is an India-based global trading
                company{' '}
                <strong className="font-bold text-white">
                  connecting quality Indian products with international markets.
                </strong>
              </p>

              <p className="about-copy-reveal">
                We simplify global sourcing through{' '}
                <strong className="font-bold text-white">
                  reliable partnerships, transparent practices, and consistent
                  quality
                </strong>
                &mdash;building lasting relationships worldwide.
              </p>

              <p className="about-copy-reveal">
                Our vision{' '}
                <em className="italic">
                  spans exports, imports, manufacturing, and distribution,
                </em>{' '}
                creating value across the global supply chain.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-Right Yellow Gold Social Strip (Larger Pill Proportions, Clear Below Aircraft) */}
        <div className="about-social-reveal pointer-events-auto mb-1 mt-4 flex justify-center sm:mb-2 lg:mb-1.5 lg:ml-auto lg:mt-1 lg:w-auto lg:justify-end lg:pr-16 xl:mb-2 xl:pr-20">
          <div
            aria-label="Connect with Setuvane International LLP on social media"
            className="inline-flex w-fit max-w-full flex-nowrap items-center justify-center divide-x divide-[#946E15]/55 rounded-[16px] bg-[#ECC246]/95 px-2.5 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.18)] backdrop-blur-[2px] sm:px-3.5 sm:py-3 lg:rounded-[18px] lg:px-4 lg:py-3.5"
          >
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                className="inline-flex min-h-[36px] shrink-0 items-center justify-center px-3.5 py-1 transition-transform duration-150 hover:scale-105 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] md:min-h-0 md:px-4 md:py-[2px] lg:px-[18px] xl:px-[22px]"
              >
                <span className="about-social-item inline-flex items-center">
                  {item.render()}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
