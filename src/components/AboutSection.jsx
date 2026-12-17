import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import WorldMapWatermark from './WorldMapWatermark';

function DiagonalWhiteBands() {
  return (
    <>
      {/* Desktop: 3 descending parallel white stripes behind containers */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        <polygon fill="#FFFFFF" points="817,285 1057,285 860,900 620,900" />
        <polygon fill="#FFFFFF" points="1049,425 1249,425 1095,900 895,900" />
        <polygon fill="#FFFFFF" points="1238,565 1398,565 1290,900 1130,900" />
      </svg>

      {/* Mobile/Tablet: matching 3 descending parallel white stripes positioned right & below body copy */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[88px] w-full sm:h-[118px] lg:hidden"
      >
        <polygon fill="#FFFFFF" points="236,0 292,0 258,100 202,100" />
        <polygon fill="#FFFFFF" points="282,36 334,36 312,100 260,100" />
        <polygon fill="#FFFFFF" points="334,58 382,58 368,100 320,100" />
      </svg>
    </>
  );
}

function WhatsAppBadge() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="h-[20px] w-[20px] shrink-0 sm:h-[22px] sm:w-[22px]"
      >
        {/* Outer crisp white speech bubble */}
        <path
          fill="#FFFFFF"
          d="M6.57 33.44A20.5 20.5 0 1 1 14.56 41.43L5.6 43.62A1.3 1.3 0 0 1 4.38 42.4Z"
        />
        {/* Inner official WhatsApp green speech bubble */}
        <path
          fill="#25D366"
          d="M9.99 32.91A17.3 17.3 0 1 1 15.09 38.01L8.92 39.51A0.45 0.45 0 0 1 8.49 39.08Z"
        />
        {/* Centered classic white telephone handset */}
        <path
          fill="#FFFFFF"
          d="M15.23 17.09C16.98 14.55 20.62 13.76 22.52 15.03C23.23 15.58 23.39 16.53 22.76 18.11C22.28 19.07 21.57 19.46 21.17 20.65C20.46 23.26 20.54 25.4 21.41 26.59C22.6 27.46 24.74 27.54 27.35 26.83C28.54 26.43 28.93 25.72 29.89 25.24C31.47 24.61 32.42 24.77 32.97 25.48C34.24 27.38 33.45 31.02 30.91 32.77C26.96 34.51 21.49 33.48 18.01 29.99C14.52 26.51 13.49 21.04 15.23 17.09Z"
        />
      </svg>
      <span className="font-['Poppins',sans-serif] text-[13px] font-bold tracking-[-0.02em] text-[#1FA855] sm:text-sm">
        WhatsApp
      </span>
    </span>
  );
}

function InstagramBadge() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-[19px] w-[19px] shrink-0 sm:h-[21px] sm:w-[21px]"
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
        <rect x="2.5" y="2.5" width="27" height="27" rx="7.2" fill="url(#ig-badge-grad)" />
        <rect
          x="7.3"
          y="7.3"
          width="17.4"
          height="17.4"
          rx="4.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
        />
        <circle
          cx="16"
          cy="16"
          r="4.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
        />
        <circle cx="21.4" cy="10.6" r="1.3" fill="#FFFFFF" />
      </svg>
      <span className="-translate-y-[1px] font-['Grand_Hotel',cursive] text-[20px] leading-none tracking-[0.01em] text-[#171717] sm:text-[22px]">
        Instagram
      </span>
    </span>
  );
}

function FacebookBadge() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[19px] w-[19px] shrink-0 sm:h-[21px] sm:w-[21px]"
      >
        <path
          fill="#1877F2"
          d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
        />
      </svg>
      <span className="font-['Poppins',sans-serif] text-[13.5px] font-bold lowercase tracking-[-0.035em] text-[#1877F2] sm:text-[15px]">
        facebook
      </span>
    </span>
  );
}

function LinkedInBadge() {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[13.5px] font-extrabold tracking-[-0.035em] text-[#0A66C2] sm:text-[15px]">
        Linked
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5"
      >
        <path
          fill="#0A66C2"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        />
      </svg>
    </span>
  );
}

function XBadge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-[#0F172A] sm:h-[18px] sm:w-[18px]"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  { name: 'WhatsApp', href: '#contact', render: () => <WhatsAppBadge /> },
  { name: 'Instagram', href: '#contact', render: () => <InstagramBadge /> },
  { name: 'Facebook', href: '#contact', render: () => <FacebookBadge /> },
  { name: 'LinkedIn', href: '#contact', render: () => <LinkedInBadge /> },
  { name: 'X', href: '#contact', render: () => <XBadge /> },
];

export default function AboutSection({ jiggleSignal = 0 }) {
  const sectionRef = useRef(null);
  const containersRef = useRef(null);
  const textAnimatedRef = useRef(false);
  const wasInViewRef = useRef(false);
  const lastJiggleAtRef = useRef(0);
  const jiggleTlRef = useRef(null);

  const playContainerJiggle = useCallback((force = false) => {
    const target = containersRef.current;
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const now = performance.now();
    if (!force && now - lastJiggleAtRef.current < 850) return;
    lastJiggleAtRef.current = now;

    if (jiggleTlRef.current) {
      jiggleTlRef.current.kill();
    }

    const tl = gsap.timeline({
      defaults: { overwrite: 'auto' },
    });

    // Heavy crane suspension: drop down -> rebound up -> damped cable jiggle -> rest at 0
    tl.fromTo(
      target,
      { y: 0, rotation: 0 },
      { y: 26, rotation: 1.4, duration: 0.24, ease: 'power2.out' }
    )
      .to(target, {
        y: -11,
        rotation: -1.0,
        duration: 0.26,
        ease: 'power2.inOut',
      })
      .to(target, {
        y: 8,
        rotation: 0.65,
        duration: 0.22,
        ease: 'sine.inOut',
      })
      .to(target, {
        y: -4,
        rotation: -0.35,
        duration: 0.2,
        ease: 'sine.inOut',
      })
      .to(target, {
        y: 2,
        rotation: 0.15,
        duration: 0.16,
        ease: 'sine.inOut',
      })
      .to(target, {
        y: 0,
        rotation: 0,
        duration: 0.18,
        ease: 'power2.out',
      });

    jiggleTlRef.current = tl;
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(sectionEl.querySelectorAll('.about-reveal'), {
        opacity: 1,
        y: 0,
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!wasInViewRef.current) {
            wasInViewRef.current = true;
            playContainerJiggle(false);
          }

          if (!textAnimatedRef.current) {
            textAnimatedRef.current = true;
            gsap.fromTo(
              sectionEl.querySelectorAll('.about-reveal'),
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform',
              }
            );
          }
        } else {
          wasInViewRef.current = false;
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(sectionEl);
    return () => {
      observer.disconnect();
      if (jiggleTlRef.current) jiggleTlRef.current.kill();
    };
  }, [playContainerJiggle]);

  useEffect(() => {
    if (jiggleSignal === 0) return undefined;

    // Trigger when arriving via navbar click, even if user is already viewing #about
    const aboutEl = sectionRef.current;
    const alreadyNearAbout = aboutEl
      ? aboutEl.getBoundingClientRect().top <= window.innerHeight * 0.45
      : false;

    if (alreadyNearAbout) {
      playContainerJiggle(true);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      playContainerJiggle(true);
    }, 340);

    return () => window.clearTimeout(timer);
  }, [jiggleSignal, playContainerJiggle]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative isolate flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0056DB] text-white"
      style={{
        background:
          'linear-gradient(140deg, #0862E6 0%, #0056DB 52%, #0046B8 100%)',
      }}
    >
      {/* Brief Seam Feather at Top Edge Only (Leaves Top-Left Header Area Rich Royal Blue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-12 md:block lg:h-14"
        style={{
          background:
            'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 22%, #39A9E8 56%, #0C9FC4 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.22) 48%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.22) 48%, rgba(0,0,0,0) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-14 md:hidden"
        style={{
          background:
            'linear-gradient(to bottom, rgba(12, 159, 196, 0.7) 0%, rgba(0, 86, 219, 0) 100%)',
        }}
      />

      {/* Subtle World Map Silhouette Watermark */}
      <WorldMapWatermark />

      {/* Three Slanted White Geometric Stripes (Desktop & Mobile) */}
      <DiagonalWhiteBands />

      {/* Suspended Twin Red Containers + Sleek Metallic Hoist Cables Moving Together */}
      <div
        ref={containersRef}
        aria-hidden="true"
        style={{ transformOrigin: '52% 0%' }}
        className="pointer-events-none relative z-10 mx-auto mt-2 w-[90%] max-w-[520px] will-change-transform lg:absolute lg:mx-0 lg:right-[0.5%] lg:top-[18px] lg:mt-0 lg:w-[56%] lg:max-w-[920px] xl:right-[1%] xl:top-[18px] xl:w-[60%] xl:max-w-[950px]"
      >
        {/* Crisp Metallic Steel Hoist Cables Seated Directly Into Pulley Sheaves */}
        <svg
          aria-hidden="true"
          viewBox="0 -150 986 330"
          className="pointer-events-none absolute inset-x-0 top-[-21.398%] z-0 h-auto w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="cable-shadow-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0" />
              <stop offset="22%" stopColor="#0F172A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="cable-metal-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0" />
              <stop offset="20%" stopColor="#E2E8F0" stopOpacity="0.88" />
              <stop offset="78%" stopColor="#CBD5E1" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Subtle Steel Depth Edge */}
          <g stroke="url(#cable-shadow-grad)" strokeWidth="2.1" strokeLinecap="round">
            <line x1="347" y1="-150" x2="328" y2="171" />
            <line x1="352" y1="-150" x2="333" y2="171" />
            <line x1="363" y1="-150" x2="344" y2="171" />
            <line x1="368" y1="-150" x2="349" y2="171" />
            <line x1="621" y1="-150" x2="644" y2="168" />
            <line x1="626" y1="-150" x2="649" y2="168" />
            <line x1="638" y1="-150" x2="661" y2="168" />
            <line x1="643" y1="-150" x2="666" y2="168" />
          </g>

          {/* Gleaming Braided Steel Core */}
          <g stroke="url(#cable-metal-grad)" strokeWidth="1.05" strokeLinecap="round">
            <line x1="347" y1="-150" x2="328" y2="171" />
            <line x1="352" y1="-150" x2="333" y2="171" />
            <line x1="363" y1="-150" x2="344" y2="171" />
            <line x1="368" y1="-150" x2="349" y2="171" />
            <line x1="621" y1="-150" x2="644" y2="168" />
            <line x1="626" y1="-150" x2="649" y2="168" />
            <line x1="638" y1="-150" x2="661" y2="168" />
            <line x1="643" y1="-150" x2="666" y2="168" />
          </g>
        </svg>

        <img
          src="/images/about-containers.png"
          alt="Crane hoisting two red shipping containers"
          className="relative z-10 h-auto w-full select-none object-contain drop-shadow-[-8px_14px_14px_rgba(0,0,0,0.34)]"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pb-28 pt-4 sm:px-10 sm:pb-20 sm:pt-6 lg:px-14 lg:pb-12 lg:pl-[64px] lg:pt-24 xl:pb-14 xl:pl-[76px] xl:pt-28">
        {/* Constrained Left Copy Column Clear of Containers & White Stripes */}
        <div className="my-auto w-full max-w-[500px] py-2 lg:my-auto lg:w-[36%] lg:max-w-[415px] lg:py-2 xl:w-[35%] xl:max-w-[435px]">
          {/* About Us Heading with Dot and White Rule */}
          <div className="about-reveal opacity-0">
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
                className="ml-1.5 inline-block h-[0.23em] w-[0.23em] rounded-full bg-white"
              />
            </h2>
            <div
              aria-hidden="true"
              className="mt-2.5 h-[3.5px] w-24 bg-white sm:w-28"
            />
          </div>

          {/* Left Terracotta/Copper Vertical Bar + Three About Paragraphs */}
          <div className="about-reveal mt-6 flex items-stretch gap-4 opacity-0 sm:mt-8 sm:gap-6">
            <div
              aria-hidden="true"
              className="w-[9px] shrink-0 bg-[#A8612D] sm:w-[10px]"
            />

            <div className="space-y-3 text-[0.9375rem] leading-[1.48] text-white/95 sm:space-y-5 sm:text-[1.02rem] xl:text-[1.0625rem]">
              <p>
                Setuvane International LLP is an India-based global trading
                company{' '}
                <strong className="font-bold text-white">
                  connecting quality Indian products with international markets.
                </strong>
              </p>

              <p>
                We simplify global sourcing through{' '}
                <strong className="font-bold text-white">
                  reliable partnerships, transparent practices, and consistent
                  quality
                </strong>
                &mdash;building lasting relationships worldwide.
              </p>

              <p>
                Our vision{' '}
                <em className="italic">
                  spans exports, imports, manufacturing, and distribution,
                </em>{' '}
                creating value across the global supply chain.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-Right Yellow Gold Social Strip (Hidden on Mobile < sm, Visible Tablet/Desktop >= sm) */}
        <div className="about-reveal mb-0 mt-7 hidden justify-center opacity-0 sm:mb-1 sm:mt-8 sm:flex lg:mb-1 lg:ml-auto lg:mt-2 lg:w-1/2 lg:justify-end lg:pr-16 xl:mb-2 xl:pr-20">
          <div
            aria-label="Connect with Setuvane International LLP on social media"
            className="inline-flex items-center divide-x divide-[#94741B]/45 rounded-2xl bg-[#E9C149]/95 px-2.5 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.18)] backdrop-blur-[2px]"
          >
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                className="inline-flex min-h-[24px] shrink-0 items-center justify-center px-3 transition-transform duration-150 hover:scale-105 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] lg:px-2.5 xl:px-3.5"
              >
                {item.render()}
              </a>
            ))}
          </div>
        </div>
      </div>
      {/* Bottom Maritime Ocean Wave Bridge Connecting Into Products Ocean Video */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[38px] w-full sm:h-[46px] lg:h-[54px]"
      >
        <defs>
          <linearGradient id="about-products-mid-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#09427C" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#043764" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#033258" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="about-products-front-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#032F52" />
            <stop offset="50%" stopColor="#023052" />
            <stop offset="100%" stopColor="#022B4A" />
          </linearGradient>
        </defs>
        <path
          fill="url(#about-products-mid-wave)"
          d="M0,34 C320,8 620,56 960,24 C1210,4 1345,30 1440,18 L1440,80 L0,80 Z"
        />
        <path
          fill="url(#about-products-front-wave)"
          d="M0,48 C300,22 600,66 940,36 C1200,14 1350,42 1440,30 L1440,80 L0,80 Z"
        />
        <path
          fill="none"
          stroke="rgba(186, 230, 253, 0.36)"
          strokeWidth="1.6"
          d="M0,48 C300,22 600,66 940,36 C1200,14 1350,42 1440,30"
        />
      </svg>
    </section>
  );
}
