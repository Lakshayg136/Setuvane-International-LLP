import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

function WorldMapWatermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.095]"
      fill="#FFFFFF"
    >
      {/* Smooth, geographically balanced continental silhouettes */}
      {/* Greenland & Arctic Islands */}
      <path d="M405 44 C432 32 478 30 502 48 C516 66 492 98 468 118 C446 130 416 116 402 92 C394 74 394 54 405 44 Z" />
      <path d="M298 42 C328 32 368 42 384 62 C386 78 358 92 332 88 C306 84 286 60 298 42 Z" />
      {/* North & Central America */}
      <path d="M68 106 C118 82 198 76 268 88 C312 96 364 114 388 138 C398 152 380 168 356 172 C340 176 334 196 314 214 C296 230 278 240 264 258 C252 274 268 292 288 306 C296 318 282 328 264 318 C236 302 214 284 194 264 C166 238 136 218 104 194 C78 172 52 132 68 106 Z" />
      {/* Caribbean Islands */}
      <path d="M286 276 C306 270 330 274 342 284 C332 292 304 290 286 276 Z" />
      {/* South America */}
      <path d="M290 326 C324 320 368 338 394 374 C418 406 410 452 386 492 C362 532 342 574 326 616 C318 634 298 630 294 606 C290 562 292 512 276 462 C264 422 256 356 290 326 Z" />
      {/* UK & Ireland */}
      <path d="M558 122 C568 112 580 118 582 136 C580 152 566 158 556 146 C552 136 552 128 558 122 Z" />
      {/* Europe & Scandinavia */}
      <path d="M598 76 C638 56 688 54 726 70 C744 82 738 108 718 124 C702 136 718 152 710 170 C698 188 666 198 636 196 C606 194 584 176 588 154 C592 136 580 94 598 76 Z" />
      {/* Africa */}
      <path d="M594 218 C646 204 714 214 756 248 C786 272 812 316 802 356 C788 398 758 438 740 486 C724 524 696 544 674 528 C656 504 652 464 644 422 C634 378 594 352 576 314 C562 280 566 232 594 218 Z" />
      {/* Madagascar */}
      <path d="M776 452 C788 446 796 464 790 488 C784 508 770 506 768 484 C768 468 770 458 776 452 Z" />
      {/* Asia, Arabian Peninsula, Indian Subcontinent & East Asia */}
      <path d="M736 92 C826 62 968 58 1106 84 C1184 100 1248 128 1266 164 C1274 186 1236 208 1196 226 C1164 242 1144 274 1112 296 C1084 316 1046 318 1022 298 C1002 280 992 316 972 346 C958 368 940 364 928 340 C914 312 894 288 866 286 C844 284 834 314 812 316 C790 318 774 290 756 266 C738 240 720 202 722 162 C724 128 718 100 736 92 Z" />
      {/* Sri Lanka */}
      <path d="M956 364 C964 364 968 378 962 384 C954 384 950 370 956 364 Z" />
      {/* Japan */}
      <path d="M1196 204 C1214 190 1228 204 1222 228 C1214 252 1192 266 1184 250 C1182 232 1186 214 1196 204 Z" />
      {/* Maritime SE Asia */}
      <path d="M1032 348 C1058 340 1094 348 1106 366 C1094 382 1054 382 1032 364 Z" />
      <path d="M1126 336 C1154 330 1188 340 1196 358 C1178 372 1142 368 1126 352 Z" />
      {/* Australia */}
      <path d="M1124 446 C1172 424 1238 430 1270 462 C1292 488 1282 536 1244 558 C1202 580 1146 568 1118 534 C1098 506 1098 462 1124 446 Z" />
      {/* New Zealand */}
      <path d="M1316 544 C1328 538 1338 552 1330 572 C1320 590 1304 584 1306 566 C1308 554 1310 548 1316 544 Z" />
    </svg>
  );
}

function DiagonalWhiteBands() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
    >
      {/* 3 descending parallel white stripes pushed higher up behind containers */}
      <polygon fill="#FFFFFF" points="817,285 1057,285 860,900 620,900" />
      <polygon fill="#FFFFFF" points="1031,480 1231,480 1095,900 895,900" />
      <polygon fill="#FFFFFF" points="1238,565 1398,565 1290,900 1130,900" />
    </svg>
  );
}

function WhatsAppBadge() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-[19px] w-[19px] shrink-0 sm:h-[21px] sm:w-[21px]"
      >
        <path
          fill="#25D366"
          d="M16 2.5C8.56 2.5 2.5 8.56 2.5 16c0 2.67.78 5.16 2.13 7.26L2.9 29.1l6.02-1.58A13.42 13.42 0 0 0 16 29.5c7.44 0 13.5-6.06 13.5-13.5S23.44 2.5 16 2.5Z"
        />
        <path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
          d="M16 4.2A11.8 11.8 0 0 0 6.1 22.3l-.9 3.6 3.7-.96A11.8 11.8 0 1 0 16 4.2Z"
        />
        <path
          fill="#FFFFFF"
          d="M12.3 10.6c-.28 0-.72.1-1.1.52-.38.42-1.44 1.4-1.44 3.42 0 2.02 1.47 3.97 1.68 4.24.2.28 2.84 4.55 7.01 6.2 3.47 1.37 4.18 1.1 4.93 1.03.75-.07 2.43-.99 2.77-1.95.34-.96.34-1.78.24-1.95-.1-.17-.38-.27-.79-.48s-2.43-1.2-2.81-1.33c-.38-.14-.65-.21-.92.2-.28.42-1.06 1.34-1.3 1.61-.24.28-.48.31-.89.1-.41-.2-1.74-.64-3.32-2.05-1.23-1.1-2.06-2.45-2.3-2.86-.24-.42-.03-.64.18-.85.19-.19.41-.48.62-.72.2-.24.27-.41.41-.69.14-.27.07-.51-.03-.72-.1-.2-.9-2.22-1.27-3.03-.32-.72-.66-.64-.92-.65Z"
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
      <span className="font-['Grand_Hotel',cursive] text-[20px] leading-none tracking-[0.01em] text-[#171717] sm:text-[22px]">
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

      {/* Three Slanted White Geometric Stripes on Lower-Right */}
      <DiagonalWhiteBands />

      {/* Mobile Bottom-Only White Geometric Corner (Never Behind White Text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[128px] -z-0 bg-white/95 lg:hidden"
        style={{
          clipPath: 'polygon(34% 28%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Suspended Twin Red Containers + Sleek Metallic Hoist Cables Moving Together */}
      <div
        ref={containersRef}
        aria-hidden="true"
        style={{ transformOrigin: '52% 0%' }}
        className="pointer-events-none relative z-10 mx-auto mt-12 w-[90%] max-w-[520px] will-change-transform lg:absolute lg:mx-0 lg:right-[0.5%] lg:top-[52px] lg:mt-0 lg:w-[60%] lg:max-w-[920px] xl:right-[1%] xl:top-[68px] xl:w-[61.5%] xl:max-w-[950px]"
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
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pb-20 pt-4 sm:px-10 sm:pb-20 sm:pt-6 lg:px-14 lg:pb-6 lg:pl-[64px] lg:pt-20 xl:pl-[76px] xl:pt-24">
        {/* Constrained Left Copy Column Clear of Containers & White Stripes */}
        <div className="my-auto w-full max-w-[500px] py-2 lg:my-auto lg:w-[36%] lg:max-w-[415px] lg:py-2 xl:w-[35%] xl:max-w-[435px]">
          {/* About US Heading with Dot and White Rule */}
          <div className="about-reveal opacity-0">
            <h2
              id="about-heading"
              className="inline-flex items-baseline font-sans font-extrabold leading-none tracking-[-0.025em] text-white"
              style={{
                fontSize: 'clamp(3rem, 2.2rem + 3vw, 4.75rem)',
              }}
            >
              <span>About US</span>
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

        {/* Bottom-Right Yellow Gold Social Strip (Right Half Below Containers) */}
        <div className="about-reveal mb-1 mt-4 flex justify-center opacity-0 sm:mb-2 lg:mb-4 lg:ml-auto lg:mt-2 lg:w-1/2 lg:justify-end lg:pr-16 xl:mb-5 xl:pr-20">
          <div
            aria-label="Connect with Setuvane International LLP on social media"
            className="inline-flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2.5 rounded-2xl bg-[#E9C149]/95 px-4 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.18)] backdrop-blur-[2px] sm:flex-nowrap sm:gap-0 sm:divide-x sm:divide-[#94741B]/45 sm:px-2.5 sm:py-3"
          >
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                className="inline-flex shrink-0 items-center justify-center px-2 transition-transform duration-150 hover:scale-105 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] sm:px-3 lg:px-2.5 xl:px-3.5"
              >
                {item.render()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
