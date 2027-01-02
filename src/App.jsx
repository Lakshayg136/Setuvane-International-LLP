import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import MaritimePreloader from './components/MaritimePreloader';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import CertificatesSection from './components/CertificatesSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import LeadershipFooterSection from './components/LeadershipFooterSection';
import ContactModal from './components/ContactModal';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Services', href: '#what-we-do' },
];

function GlobalTradeIcon() {
  const maskId = useId();
  const arrowCurve = 'M 7.5 31.5 C 6.2 40 16.5 42.5 29.5 33 C 37.5 27 41.2 19 37 11.2';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="h-7 w-7 shrink-0 text-[#171717] sm:h-9 sm:w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <mask id={maskId}>
          <rect width="48" height="48" fill="white" />
          <path
            d={arrowCurve}
            stroke="black"
            strokeWidth="5.2"
            strokeLinecap="round"
            fill="none"
          />
        </mask>
      </defs>

      {/* Globe with clean cutout gap along the orbiting arrow */}
      <g mask={`url(#${maskId})`}>
        <circle cx="22" cy="24" r="14" />
        <ellipse cx="22" cy="24" rx="7.2" ry="14" />
        <line x1="22" y1="10" x2="22" y2="38" />
        <line x1="8" y1="24" x2="36" y2="24" />
        <path d="M10.8 16.5 Q22 20 33.2 16.5" />
        <path d="M10.8 31.5 Q22 28 33.2 31.5" />
      </g>

      {/* Orbiting trade arrow with solid pointed tip */}
      <path d={arrowCurve} strokeWidth="2.1" />
      <polygon
        points="35.0,7.5 41.2,10.8 35.4,13.4"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function ReliablePartnershipIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="h-7 w-7 shrink-0 text-[#171717] sm:h-9 sm:w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Star & 3 sparkle rays */}
      <line x1="24" y1="2.5" x2="24" y2="5.5" />
      <line x1="17" y1="4.8" x2="19.2" y2="7" />
      <line x1="31" y1="4.8" x2="28.8" y2="7" />
      <polygon points="24,8.2 25.8,12 29.8,12.5 26.8,15.2 27.6,19.2 24,17.1 20.4,19.2 21.2,15.2 18.2,12.5 22.2,12" />
      {/* Symmetrical left & right sleeve cuffs */}
      <path d="M5.5 31.5 L10 22.5 L15 25 L10.5 34 Z" />
      <path d="M42.5 31.5 L38 22.5 L33 25 L37.5 34 Z" />
      {/* Top clasp & right-hand thumb */}
      <path d="M14.5 25.5 C16.5 26.2 18.2 25.8 20 24.4 C21.2 23.5 22.4 23.6 23.6 24.4" />
      <path d="M33.5 25.8 C31.5 26.4 30 25.8 28.4 24.6 C26.6 23.4 24.4 23.6 22.6 25.2 L19.2 28 C18.2 28.8 19 30.3 20.5 30 L24 29 L33.5 35" />
      {/* Lower palm & 4 rounded pill fingers */}
      <path d="M11 33.2 L13.6 35.2" />
      <rect x="13.4" y="32.4" width="2.9" height="5.2" rx="1.45" transform="rotate(38 14.85 35)" />
      <rect x="15.8" y="34.4" width="2.9" height="5.4" rx="1.45" transform="rotate(38 17.25 37.1)" />
      <rect x="18.2" y="36.3" width="2.9" height="5.2" rx="1.45" transform="rotate(38 19.65 38.9)" />
      <rect x="20.6" y="38.1" width="2.9" height="4.8" rx="1.45" transform="rotate(38 22.05 40.5)" />
      {/* Tucked lower-right curled fingers */}
      <path d="M37 33.2 L34.2 35.4 C35 36.6 33.6 38.4 32 37.6 C32 39.2 30.2 40.6 28.8 39.6 C28.6 41.2 26.8 42.4 25.4 41.2 C25 42.6 23.6 43.2 22.6 42.2" />
      <line x1="29.4" y1="35.8" x2="32" y2="37.6" />
      <line x1="26.6" y1="37.8" x2="29" y2="39.6" />
    </svg>
  );
}

function CommitmentQualityIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="h-7 w-7 shrink-0 text-[#171717] sm:h-9 sm:w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Gear ring open at 45deg bottom-right for magnifier handle */}
      <path d="M 26.61 32.50 A 12.8 12.8 0 0 1 23.77 33.50 L 23.39 37.02 L 18.61 37.02 L 18.23 33.50 A 12.8 12.8 0 0 1 14.12 31.80 L 11.36 34.02 L 7.98 30.64 L 10.20 27.88 A 12.8 12.8 0 0 1 8.50 23.77 L 4.98 23.39 L 4.98 18.61 L 8.50 18.23 A 12.8 12.8 0 0 1 10.20 14.12 L 7.98 11.36 L 11.36 7.98 L 14.12 10.20 A 12.8 12.8 0 0 1 18.23 8.50 L 18.61 4.98 L 23.39 4.98 L 23.77 8.50 A 12.8 12.8 0 0 1 27.88 10.20 L 30.64 7.98 L 34.02 11.36 L 31.80 14.12 A 12.8 12.8 0 0 1 33.50 18.23 L 37.02 18.61 L 37.02 23.39 L 33.50 23.77 A 12.8 12.8 0 0 1 32.50 26.61" />
      {/* Double concentric magnifier rim */}
      <circle cx="21" cy="21" r="10.2" />
      <circle cx="21" cy="21" r="7.5" />
      {/* Outlined rounded checkmark */}
      <path
        d="M 18.2 20.4 C 17.6 19.8 16.6 19.8 16.0 20.4 C 15.4 21.0 15.4 22.0 16.0 22.6 L 19.0 25.6 C 19.6 26.2 20.6 26.2 21.2 25.6 L 26.4 20.4 C 27.0 19.8 27.0 18.8 26.4 18.2 C 25.8 17.6 24.8 17.6 24.2 18.2 L 20.1 22.3 Z"
        strokeWidth="1.4"
      />
      {/* Magnifier neck + capsule handle */}
      <g transform="translate(21, 21) rotate(-45)">
        <rect x="-1.6" y="10.2" width="3.2" height="3.2" />
        <rect x="-2.6" y="13.4" width="5.2" height="11.4" rx="2.6" />
      </g>
    </svg>
  );
}

function StrongerTomorrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="h-7 w-7 shrink-0 text-[#171717] sm:h-9 sm:w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 4 stepped growth bars */}
      <rect x="9.5" y="32" width="5" height="7" rx="0.6" />
      <rect x="17" y="27.5" width="5" height="11.5" rx="0.6" />
      <rect x="24.5" y="22.5" width="5" height="16.5" rx="0.6" />
      <rect x="32" y="17" width="5" height="22" rx="0.6" />
      {/* Rising growth trend arrow */}
      <path d="M8.5 26 Q22.5 22.5 35.5 10" strokeWidth="1.7" />
      <polyline points="30.5 10 35.8 9.8 35.6 15" strokeWidth="1.7" />
    </svg>
  );
}

const HERO_PILLARS = [
  {
    Icon: GlobalTradeIcon,
    line1: 'Global Trade',
    line2: 'Expertise',
  },
  {
    Icon: ReliablePartnershipIcon,
    line1: 'Reliable',
    line2: 'Partnership',
  },
  {
    Icon: CommitmentQualityIcon,
    line1: 'Commitment',
    line2: 'to Quality',
  },
  {
    Icon: StrongerTomorrowIcon,
    line1: 'Building a',
    line2: 'Stronger Tomorrow',
  },
];

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [isOverBlue, setIsOverBlue] = useState(false);
  const [requestedProduct, setRequestedProduct] = useState(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [activeFloatingDock, setActiveFloatingDock] = useState(null);
  const heroRef = useRef(null);
  const navRef = useRef(null);
  const floatingDockRef = useRef(null);
  const navIndicatorRef = useRef(null);
  const navItemRefs = useRef({});
  const indicatorReadyRef = useRef(false);

  const targetNav = hoveredNav ?? activeNav;
  const targetNavRef = useRef(targetNav);
  targetNavRef.current = targetNav;
  const isHoveringOther = Boolean(hoveredNav && hoveredNav !== activeNav);
  const isHoveringOtherRef = useRef(isHoveringOther);
  isHoveringOtherRef.current = isHoveringOther;

  const handlePreloaderComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  // Close popped mobile contact pills on outside tap or Escape
  useEffect(() => {
    if (!activeFloatingDock) return undefined;
    const onPointerDown = (event) => {
      if (floatingDockRef.current && !floatingDockRef.current.contains(event.target)) {
        setActiveFloatingDock(null);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveFloatingDock(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeFloatingDock]);

  // Ensure page reloads always reset to top of Home after the opening preloader
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Keep ScrollTrigger trigger offsets synced across responsive resizes, HMR, and image loads
  useEffect(() => {
    let rafId = 0;
    const scheduleRefresh = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        ScrollTrigger.refresh();
      });
    };

    const ro = new ResizeObserver(scheduleRefresh);
    ro.observe(document.body);
    window.addEventListener('load', scheduleRefresh);

    return () => {
      ro.disconnect();
      window.removeEventListener('load', scheduleRefresh);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectProduct = useCallback((productId) => {
    setRequestedProduct({ id: productId, ts: Date.now() });
  }, []);

  const openContactModal = useCallback((subject = '') => {
    setContactSubject(typeof subject === 'string' ? subject : '');
    setContactModalOpen(true);
  }, []);

  const moveIndicator = useCallback((immediate = false) => {
    const navEl = navRef.current;
    const targetEl = navItemRefs.current[targetNavRef.current];
    const indicator = navIndicatorRef.current;
    if (!navEl || !indicator) return;
    if (!targetEl) {
      gsap.to(indicator, { opacity: 0, duration: 0.2, overwrite: 'auto' });
      return;
    }

    const navRect = navEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    if (navRect.width === 0 || targetRect.width === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const barWidth = isHoveringOtherRef.current
      ? targetRect.width
      : Math.min(22, targetRect.width * 0.48);
    const barX =
      targetRect.left - navRect.left + (targetRect.width - barWidth) / 2;

    const nextProps = {
      x: barX,
      width: barWidth,
      opacity: 1,
    };

    if (immediate || !indicatorReadyRef.current || prefersReducedMotion) {
      gsap.set(indicator, nextProps);
      indicatorReadyRef.current = true;
    } else {
      gsap.to(indicator, {
        ...nextProps,
        duration: 0.38,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  }, []);

  useLayoutEffect(() => {
    moveIndicator(false);
  }, [targetNav, isHoveringOther, introComplete, moveIndicator]);

  useLayoutEffect(() => {
    const onResize = () => moveIndicator(true);
    window.addEventListener('resize', onResize);

    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) moveIndicator(true);
    });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [moveIndicator]);

  const handleNavClick = useCallback((event, link, closeMobile = false) => {
    setActiveNav(link.label);
    if (event.detail > 0 && event.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
    if (closeMobile) {
      setMobileMenuOpen(false);
    }

    const targetId = link.href.startsWith('#') ? link.href.slice(1) : '';
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (targetEl) {
      event.preventDefault();
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const aboutEl = document.getElementById('about');
      const productsEl = document.getElementById('products');
      const certificatesEl = document.getElementById('certificates');
      const whatWeDoEl = document.getElementById('what-we-do');
      const leadershipEl = document.getElementById('leadership');

      const aboutTop = aboutEl ? aboutEl.getBoundingClientRect().top : Infinity;
      const productsTop = productsEl
        ? productsEl.getBoundingClientRect().top
        : Infinity;
      const certificatesTop = certificatesEl
        ? certificatesEl.getBoundingClientRect().top
        : Infinity;
      const whatWeDoTop = whatWeDoEl
        ? whatWeDoEl.getBoundingClientRect().top
        : Infinity;
      const leadershipTop = leadershipEl
        ? leadershipEl.getBoundingClientRect().top
        : Infinity;
      const vhMid = window.innerHeight * 0.45;

      if (leadershipTop <= vhMid) {
        setActiveNav('');
      } else if (whatWeDoTop <= vhMid) {
        setActiveNav('Services');
      } else if (certificatesTop <= vhMid) {
        setActiveNav('Certificates');
      } else if (productsTop <= vhMid) {
        setActiveNav('Products');
      } else if (aboutTop <= vhMid) {
        setActiveNav('About Us');
      } else {
        setActiveNav('Home');
      }

      const contactEl = document.getElementById('contact');
      const contactTop = contactEl
        ? contactEl.getBoundingClientRect().top
        : Infinity;
      const isDesktop = window.innerWidth >= 1024;

      setIsOverBlue(
        (aboutTop <= 56 && certificatesTop > 56) ||
        (isDesktop ? leadershipTop <= 56 : contactTop <= 56)
      );
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useLayoutEffect(() => {
    if (!introComplete || !heroRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set('.hero-stagger, .hero-mask-reveal', {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        gsap.set('.hero-rule-draw', { scaleX: 1, opacity: 1 });
        return;
      }

      const heroEase = CustomEase.create('hero-editorial', '0.16, 1, 0.28, 1');
      const tl = gsap.timeline();

      tl.fromTo(
        '.hero-ship-enter',
        { scale: 1.09, x: 24, opacity: 0.45 },
        {
          scale: 1,
          x: 0,
          opacity: 1,
          duration: 1.25,
          ease: heroEase,
          clearProps: 'transform',
        },
        0
      )
        .fromTo(
          '.hero-stagger',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.08,
            ease: heroEase,
            clearProps: 'transform',
          },
          0
        )
        .fromTo(
          '.hero-mask-reveal',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 16, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: heroEase,
            clearProps: 'clipPath,transform',
          },
          0.08
        )
        .fromTo(
          '.hero-rule-line',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.62,
            ease: heroEase,
            clearProps: 'transform',
          },
          0.22
        )
        .fromTo(
          '.hero-arrow-enter',
          { x: -14, y: 14, scale: 0.45, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
          },
          0.3
        )
        .fromTo(
          '.hero-rule-draw',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            ease: heroEase,
            clearProps: 'transform',
          },
          0.28
        )
        .fromTo(
          '.hero-pillar-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: heroEase,
            clearProps: 'transform',
          },
          0.36
        );
    }, heroRef);

    return () => ctx.revert();
  }, [introComplete]);

  return (
    <>
      <div className="relative min-h-screen w-full overflow-x-clip bg-white text-[#171717]">
        <MaritimePreloader onComplete={handlePreloaderComplete} />

        {/* Persistent Transparent Header Across Home & About Sections */}
        <header className="fixed inset-x-0 top-0 z-40 w-full bg-transparent">
          <div className="mx-auto flex max-w-[92rem] items-center justify-between px-4 py-3 sm:px-6 lg:px-8 lg:py-4 xl:px-14 xl:py-5">
            {/* Adaptive Setuvane S-Bridge Emblem (Black on Light, White on Dark) + Company Lettering */}
            <a
              href="#top"
              onClick={(e) =>
                handleNavClick(e, { label: 'Home', href: '#top' })
              }
              className="hero-stagger flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2B63] focus-visible:ring-offset-2"
            >
              <span className="relative block h-10 w-10 shrink-0 sm:h-11 sm:w-11">
                <img
                  src="/images/setuvane-logo-black.png"
                  alt="Setuvane International LLP logo"
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${isOverBlue ? 'opacity-0' : 'opacity-100'
                    }`}
                />
                <img
                  src="/images/setuvane-logo-white.png"
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${isOverBlue ? 'opacity-100' : 'opacity-0'
                    }`}
                />
              </span>
              <span className="flex flex-col leading-[1.15]">
                <span
                  className={`font-sans text-[0.95rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 sm:text-[1.05rem] ${isOverBlue ? 'text-white' : 'text-[#171717]'
                    }`}
                >
                  SETUVANE
                </span>
                <span
                  className={`font-sans text-[0.75rem] font-medium uppercase tracking-[0.12em] transition-colors duration-300 sm:text-[0.85rem] ${isOverBlue ? 'text-white/90' : 'text-[#171717]/80'
                    }`}
                >
                  INTERNATIONAL LLP
                </span>
              </span>
            </a>

            {/* White Rounded Navigation Pill with Smooth Dragging Underline */}
            <nav
              ref={navRef}
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="hero-stagger relative hidden items-center gap-0.5 rounded-full bg-white px-3.5 py-1 shadow-[0_2px_14px_rgba(15,23,42,0.08)] lg:flex lg:gap-1 xl:gap-2 xl:px-6"
            >
              <span
                ref={navIndicatorRef}
                aria-hidden="true"
                className="nav-active-bar pointer-events-none absolute bottom-1.5 left-0 h-[2px] rounded-full bg-[#991B2B] opacity-0"
              />

              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.label;
                const isHighlighted = targetNav === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={() => setHoveredNav(link.label)}
                    onFocus={() => setHoveredNav(link.label)}
                    onBlur={() => setHoveredNav(null)}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`whitespace-nowrap rounded-full px-3 py-2 text-[0.86rem] font-medium transition-colors duration-200 focus:outline-none focus-visible:outline-none lg:px-3 lg:text-[0.88rem] xl:px-5 xl:text-[0.95rem] ${isHighlighted
                      ? 'text-[#991B2B]'
                      : 'text-[#171717] hover:text-[#991B2B]'
                      }`}
                  >
                    <span
                      ref={(el) => {
                        navItemRefs.current[link.label] = el;
                      }}
                    >
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Burgundy CONTACT US Pill + Mobile/Tablet Menu Button */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => openContactModal('')}
                className="hidden min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#991B2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white shadow-sm transition-colors duration-150 hover:bg-[#7D1522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B2B] focus-visible:ring-offset-2 sm:inline-flex lg:px-6 xl:px-8"
              >
                CONTACT US
              </button>

              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="relative z-50 inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-slate-200 bg-white text-[#171717] shadow-sm lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="mx-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:mx-6 lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeNav === link.label;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, link, true)}
                      className={`flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm transition-colors duration-150 ${isActive
                        ? 'bg-[#991B2B]/10 font-medium text-[#991B2B]'
                        : 'font-normal text-[#171717] hover:bg-slate-50'
                        }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openContactModal('');
                  }}
                  className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#991B2B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white sm:hidden"
                >
                  CONTACT US
                </button>
              </div>
            </nav>
          )}
        </header>

        {/* Full-Viewport Hero matching Canva Reference */}
        <div
          id="top"
          ref={heroRef}
          className="relative flex min-h-[560px] w-full flex-col justify-start gap-7 overflow-hidden sm:min-h-[620px] md:min-h-0 md:justify-start md:gap-8 lg:isolate lg:min-h-[100dvh] lg:justify-between lg:gap-0"
          style={{
            background:
              'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 22%, #39A9E8 56%, #0C9FC4 100%)',
          }}
        >
          {/* Background Ship Image (Original User File, Compactly Sized on Right) */}
          <div
            aria-hidden="true"
            className="hero-ship-enter pointer-events-none absolute inset-x-0 bottom-0 top-0 z-0 overflow-hidden md:bottom-[22%] md:left-[18%] md:top-[3%] lg:bottom-0 lg:left-[14%] lg:top-[3%] lg:-z-20"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 20%, black 85%, rgba(0,0,0,0.4) 95%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 20%, black 85%, rgba(0,0,0,0.4) 95%, transparent 100%)',
            }}
          >
            <img
              src="/images/vecteezy-cargo-ship.jpeg"
              alt="Cargo ship sailing through calm waters"
              {...{ fetchpriority: 'high' }}
              className="h-full w-full object-cover object-[50%_bottom] sm:object-[42%_bottom] md:object-[24%_bottom] lg:object-[18%_bottom]"
            />
          </div>

          {/* Smooth White-to-Cyan Left Blend Over Image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden md:block lg:-z-10"
            style={{
              background:
                'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 23%, rgba(255,255,255,0.96) 29%, rgba(255,255,255,0.82) 37%, rgba(255,255,255,0.46) 46%, rgba(255,255,255,0.14) 54%, rgba(255,255,255,0) 62%)',
            }}
          />

          {/* Mobile Scrim for Legible Text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.94) 50%, rgba(255,255,255,0.58) 76%, rgba(255,255,255,0.22) 100%)',
            }}
          />

          {/* Seamless Bottom Edge Blend into About Us Blue (Matches About Seam Veil) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-28 md:block lg:-z-10"
            style={{
              background:
                'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 23%, #EFF8FE 37%, #B3DEF8 46%, #4897E7 54%, #2B8AE6 58%, #0760E3 72%, #0760E3 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 50%, black 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 50%, black 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 md:hidden"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0, 86, 219, 0) 0%, rgba(0, 86, 219, 0.48) 42%, rgba(0, 86, 219, 0.88) 78%, #0056DB 100%)',
            }}
          />

          {/* Fixed Header Offset Spacer to Preserve Hero Vertical Proportions */}
          <div aria-hidden="true" className="h-[68px] shrink-0 sm:h-[74px] lg:h-[5.25rem]" />

          {/* Main Hero Content */}
          <main className="relative z-20 mx-auto flex w-full max-w-[92rem] flex-col justify-start px-4 pb-1 pt-2 sm:px-6 sm:pt-3 md:flex-none md:justify-start md:pt-12 lg:flex-1 lg:justify-center lg:px-8 lg:pb-2 lg:pt-2 xl:pl-[4.75rem] xl:pr-14">
            <div className="max-w-3xl">
              {/* Eyebrow: VALUE THAT TRAVELS • TRUST THAT LASTS ——— */}
              <div
                className={`hero-mask-reveal flex flex-wrap items-center gap-3 sm:gap-5 ${introComplete ? '' : 'opacity-0'
                  }`}
              >
                <span className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171717] sm:gap-3.5 sm:text-[0.875rem] sm:tracking-[0.15em]">
                  <span>VALUE THAT TRAVELS</span>
                  <span aria-hidden="true">•</span>
                  <span>TRUST THAT LASTS</span>
                </span>
                <span
                  aria-hidden="true"
                  className="hero-rule-line hidden h-[1.5px] w-24 bg-[#171717] sm:inline-block lg:w-28"
                />
              </div>

              {/* Dominant SETUVANE + INTERNATIONAL ↗ */}
              <div
                className={`hero-mask-reveal mt-5 ${introComplete ? '' : 'opacity-0'
                  }`}
              >
                <h1
                  className="hero-display-title font-display font-bold uppercase leading-[0.85] tracking-[0.02em] text-[#0D2B63]"
                  style={{
                    textShadow:
                      '5px 8px 16px rgba(11, 25, 44, 0.42), 2px 3px 6px rgba(11, 25, 44, 0.28)',
                  }}
                >
                  SETUVANE
                </h1>
                <div className="mt-1.5 flex items-center gap-1.5 sm:gap-3 lg:gap-4">
                  <span className="hero-display-sub whitespace-nowrap font-display font-bold uppercase leading-[0.9] tracking-[0.025em] text-[#39A9E8]">
                    INTERNATIONAL LLP
                  </span>
                  <ArrowUpRight
                    className="hero-arrow-enter h-7 w-7 shrink-0 text-[#39A9E8] sm:h-11 sm:w-11 md:h-12 md:w-12 lg:h-[52px] lg:w-[52px]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Burgundy Accent Rule */}
              <div
                aria-hidden="true"
                className={`hero-rule-draw mt-4 mb-5 h-[4px] w-32 bg-[#991B2B] md:mt-2.5 md:mb-4 ${introComplete ? '' : 'opacity-0'
                  }`}
              />

              {/* Subheadline */}
              <p
                className={`hero-mask-reveal text-pretty max-w-xl text-lg font-normal leading-[1.35] text-[#171717] sm:text-[1.5rem] lg:text-[1.65rem] ${introComplete ? '' : 'opacity-0'
                  }`}
              >
                Connecting Quality Indian Products
                <br className="hidden sm:inline" /> with{' '}
                <span className="font-medium text-[#991B2B]">
                  Global Markets.
                </span>
              </p>

              {/* CTA Pill Button */}
              <div
                className={`hero-stagger mt-4 sm:mt-5 ${introComplete ? '' : 'opacity-0'
                  }`}
              >
                <a
                  href="#products"
                  onClick={(e) =>
                    handleNavClick(e, { label: 'Products', href: '#products' })
                  }
                  className="inline-flex items-center gap-3 rounded-full bg-[#991B2B] px-7 py-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-white shadow-sm transition-colors duration-150 hover:bg-[#7D1522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B2B] focus-visible:ring-offset-2 sm:gap-3.5 sm:px-8 sm:py-3 sm:text-[0.9375rem]"
                >
                  <span>EXPLORE OUR OFFERINGS</span>
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </main>

          {/* Bottom Subtle Translucent Feature Strip (Flush Left & Ended at Ship Half) */}
          <footer className="relative z-30 mx-auto w-full max-w-[92rem] px-4 pb-12 pt-1 sm:px-6 sm:pb-14 md:mt-10 md:pb-6 md:pt-2 lg:z-20 lg:mt-0 lg:px-8 lg:pb-8 xl:pl-[4.75rem] xl:pr-14">
            <div
              className={`hero-stagger grid w-full grid-cols-2 gap-x-2 gap-y-1 bg-white/35 px-3 py-2.5 backdrop-blur-[4px] sm:gap-0 sm:px-2.5 md:max-w-none md:grid-cols-4 md:gap-0 md:bg-white/40 md:px-2 md:py-3.5 lg:inline-flex lg:w-auto lg:max-w-none lg:items-center lg:gap-0 lg:divide-x lg:divide-black lg:bg-white/35 lg:pl-0 lg:pr-5 lg:py-3 ${introComplete ? '' : 'opacity-0'
                }`}
            >
              {HERO_PILLARS.map(({ Icon, line1, line2 }, index) => (
                <div
                  key={line1}
                  className={`hero-pillar-item relative flex items-center gap-2 px-1 py-1 sm:gap-2.5 sm:px-2 md:flex-col md:items-center md:justify-center md:gap-1.5 md:px-2 md:py-0.5 md:text-center lg:flex-row lg:items-center lg:justify-start lg:gap-2.5 lg:py-0 lg:text-left ${index === 0 ? 'lg:pl-0 lg:pr-5' : 'lg:px-5'
                    } ${index === HERO_PILLARS.length - 1 ? 'lg:pr-0' : ''}`}
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-1/2 hidden h-7 w-px -translate-y-1/2 bg-black/25 md:block lg:hidden"
                    />
                  )}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center sm:h-9 sm:w-9">
                    <Icon />
                  </span>
                  <span className="text-[12px] font-medium leading-[1.28] tracking-[-0.01em] text-[#171717] sm:whitespace-nowrap sm:text-[0.875rem] sm:leading-snug sm:tracking-normal md:text-[0.8125rem] md:leading-[1.25] lg:text-[0.875rem] lg:leading-snug">
                    <span className="block">{line1}</span>
                    <span className="block">{line2}</span>
                  </span>
                </div>
              ))}
            </div>
          </footer>
        </div>

        {/* About Us Section Directly Below Hero */}
        <AboutSection />

        {/* Products Section: Interactive Showcase + 6-Card Catalog Grid */}
        <ProductsSection
          requestedProduct={requestedProduct}
          onRequestQuote={openContactModal}
        />

        {/* Certificates & Compliance Section */}
        <CertificatesSection onRequestQuote={openContactModal} />

        {/* What We Do: 4 Core Strategic Pillars */}
        <WhatWeDoSection onRequestQuote={openContactModal} />

        {/* Final Page: Split Leadership Showcase (~50%) + Corporate Footer (#contact) */}
        <LeadershipFooterSection
          onNavigate={handleNavClick}
          onSelectProduct={handleSelectProduct}
        />

        {/* Persistent Compact Floating Contact Buttons */}
        <div
          ref={floatingDockRef}
          className={`fixed bottom-[max(1.75rem,calc(env(safe-area-inset-bottom,0px)+1rem))] left-1/2 z-40 flex -translate-x-1/2 flex-row items-center gap-2.5 transition-opacity duration-300 md:bottom-5 md:left-auto md:right-5 md:translate-x-0 md:flex-col md:items-end md:gap-2.5 ${introComplete ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
        >
          <div className="relative h-11 w-11">
            {/* Mobile Pop-Left Mail ID Pill */}
            <a
              href="mailto:info@setuvane.com"
              tabIndex={activeFloatingDock === 'mail' ? 0 : -1}
              aria-hidden={activeFloatingDock !== 'mail'}
              className={`absolute right-full top-1/2 mr-1.5 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/25 bg-[#0F172A]/95 px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-white shadow-lg backdrop-blur-md transition-all duration-200 md:hidden ${activeFloatingDock === 'mail'
                ? 'pointer-events-auto translate-x-0 opacity-100'
                : 'pointer-events-none translate-x-2 opacity-0'
                }`}
            >
              info@setuvane.com
            </a>

            <a
              href="mailto:info@setuvane.com"
              aria-label="Email info@setuvane.com"
              aria-expanded={activeFloatingDock === 'mail'}
              onClick={(event) => {
                if (window.innerWidth < 768 && activeFloatingDock !== 'mail') {
                  event.preventDefault();
                  setActiveFloatingDock('mail');
                }
              }}
              className="group relative block h-11 w-11 focus-visible:outline-none"
            >
              <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-white/25 bg-[#0F172A]/90 px-4 py-2 text-xs font-medium tracking-wide text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none md:block md:text-[0.8125rem]">
                info@setuvane.com
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-white bg-[#DFA628] text-white shadow-[0_8px_20px_rgba(7,22,44,0.38)] ring-0 transition-transform duration-200 group-hover:scale-105 group-focus-visible:ring-[#171717] group-focus-visible:ring-offset-2 motion-reduce:transition-none md:border-2 md:bg-[#E9B943] md:shadow-[0_6px_18px_rgba(15,23,42,0.22)] md:ring-2 md:ring-[#E9B943]">
                <Mail className="h-3.5 w-3.5 md:h-[18px] md:w-[18px]" strokeWidth={2} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="relative h-11 w-11">
            {/* Mobile Pop-Right Phone Number Pill */}
            <a
              href="tel:+919876543210"
              tabIndex={activeFloatingDock === 'phone' ? 0 : -1}
              aria-hidden={activeFloatingDock !== 'phone'}
              className={`absolute left-full top-1/2 ml-1.5 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/25 bg-[#0F172A]/95 px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-white shadow-lg backdrop-blur-md transition-all duration-200 md:hidden ${activeFloatingDock === 'phone'
                ? 'pointer-events-auto translate-x-0 opacity-100'
                : 'pointer-events-none -translate-x-2 opacity-0'
                }`}
            >
              +91 98765 43210
            </a>

            <a
              href="tel:+919876543210"
              aria-label="Call +91 98765 43210"
              aria-expanded={activeFloatingDock === 'phone'}
              onClick={(event) => {
                if (window.innerWidth < 768 && activeFloatingDock !== 'phone') {
                  event.preventDefault();
                  setActiveFloatingDock('phone');
                }
              }}
              className="group relative block h-11 w-11 focus-visible:outline-none"
            >
              <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-white/25 bg-[#0F172A]/90 px-4 py-2 text-xs font-medium tracking-wide text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none md:block md:text-[0.8125rem]">
                +91 98765 43210
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-white bg-[#DFA628] text-white shadow-[0_8px_20px_rgba(7,22,44,0.38)] ring-0 transition-transform duration-200 group-hover:scale-105 group-focus-visible:ring-[#171717] group-focus-visible:ring-offset-2 motion-reduce:transition-none md:border-2 md:bg-[#E9B943] md:shadow-[0_6px_18px_rgba(15,23,42,0.22)] md:ring-2 md:ring-[#E9B943]">
                <Phone className="h-3.5 w-3.5 md:h-[18px] md:w-[18px]" strokeWidth={2} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Native Top-Layer Requirements Popup Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        initialSubject={contactSubject}
        onClose={() => setContactModalOpen(false)}
      />
    </>
  );
}
