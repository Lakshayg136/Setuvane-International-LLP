import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { Mail, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const FOUNDERS = [
  {
    name: 'Lakshay Gupta',
    role: 'Co-Founder & Designated Partner',
    email: 'lakshay@setuvane.com',
  },
  {
    name: 'Devesh Agrawal',
    role: 'Co-Founder & Designated Partner',
    email: 'devesh@setuvane.com',
  },
];

const FOOTER_EXPLORE_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Services', href: '#what-we-do' },
  { label: 'Leadership', href: '#leadership' },
];

const FOOTER_PORTFOLIO_LINKS = [
  { label: 'Industrial Thermal Coal', href: '#products' },
  { label: 'GI-Origin Foxnuts', href: '#products' },
  { label: 'Fresh Fruits & Vegetables', href: '#products' },
  { label: 'Cotton Textiles & Silk', href: '#products' },
  { label: 'Single-Origin Spices', href: '#products' },
];

// Generate angled diagonal halftone dot cluster: large dense dots near the photo edge shrinking dramatically toward bottom-left
const HALFTONE_DOTS = (() => {
  const dots = [];
  const angle = (-28 * Math.PI) / 180;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const spacing = 16.5;

  for (let row = -12; row <= 22; row += 1) {
    for (let col = -8; col <= 14; col += 1) {
      const lx = col * spacing;
      const ly = row * spacing;
      const cx = 86 + lx * cosA - ly * sinA;
      const cy = 695 + lx * sinA + ly * cosA;

      if (cx < -6 || cx > 235 || cy < 485 || cy > 898) continue;

      const nearPhotoEdge = (cx / 185) * 0.68 + ((895 - cy) / 380) * 0.44;
      const t = Math.max(0.05, Math.min(1, nearPhotoEdge));
      const radius = Number((1.05 + 5.6 * Math.pow(t, 1.15)).toFixed(2));
      const opacity = Number((0.18 + 0.44 * t).toFixed(2));

      dots.push({
        key: `${row}-${col}`,
        cx: Number(cx.toFixed(1)),
        cy: Number(cy.toFixed(1)),
        r: radius,
        opacity,
      });
    }
  }
  return dots;
})();

export default function LeadershipFooterSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const uid = useId().replace(/:/g, '');
  const curveClipId = `lead-curve-clip-${uid}`;
  const [activeFounder, setActiveFounder] = useState(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(
        sectionEl.querySelectorAll(
          '.lead-curve-sweep, .lead-photo-reveal, .lead-ribbon-reveal, .lead-mask-reveal, .footer-col-reveal'
        ),
        { opacity: 1, x: 0, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
      );
      gsap.set(sectionEl.querySelectorAll('.lead-bar-draw'), {
        scaleX: 1,
        opacity: 1,
      });
      return undefined;
    }

    const leadEase = CustomEase.create('lead-editorial', '0.16, 1, 0.28, 1');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 76%',
          end: 'bottom 15%',
          toggleActions: 'restart reverse restart reverse',
        },
      });

      tl.fromTo(
        '.lead-curve-sweep',
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.9,
          ease: leadEase,
          clearProps: 'clipPath',
        },
        0
      )
        .fromTo(
          '.lead-photo-reveal',
          { y: 28, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: leadEase,
            clearProps: 'transform',
          },
          0.1
        )
        .fromTo(
          '.lead-ribbon-reveal',
          { scale: 0.7, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.58,
            stagger: 0.14,
            ease: 'back.out(1.6)',
            clearProps: 'transform',
          },
          0.26
        )
        .fromTo(
          '.lead-mask-reveal',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 16, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.09,
            ease: leadEase,
            clearProps: 'clipPath,transform',
          },
          0.14
        )
        .fromTo(
          '.lead-bar-draw',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.58,
            stagger: 0.1,
            ease: leadEase,
            clearProps: 'transform',
          },
          0.22
        );

      gsap.fromTo(
        '.footer-col-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: leadEase,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 90%',
            end: 'bottom 20%',
            toggleActions: 'restart reverse restart reverse',
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full overflow-hidden">
      {/* Main Leadership Stage: Split Royal Blue & Off-White Canvas with S-Curve Wave */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#F8F9FA] text-[#2A1A5E]"
      >
        {/* Desktop ~37% Royal Blue Split Panel Sweeping into Bottom S-Curve Wave & Halftone Dots */}
        <div
          aria-hidden="true"
          className="lead-curve-sweep pointer-events-none absolute inset-0 hidden lg:block"
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="block h-full w-full"
          >
            <defs>
              <clipPath id={curveClipId}>
                <path d="M 0,0 L 535,0 L 535,440 C 535,670 775,830 1075,838 L 1440,840 L 1440,900 L 0,900 Z" />
              </clipPath>
            </defs>

            <path
              d="M 0,0 L 535,0 L 535,440 C 535,670 775,830 1075,838 L 1440,840 L 1440,900 L 0,900 Z"
              fill="#0B57D0"
            />

            <g clipPath={`url(#${curveClipId})`} fill="#D8E8FF">
              {HALFTONE_DOTS.map((dot) => (
                <circle
                  key={dot.key}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  opacity={dot.opacity}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Mobile / Tablet Compact Royal Blue Top Bar & Bottom Wave (< 1024px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[#0B57D0] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[#0B57D0] lg:hidden"
          style={{
            clipPath: 'polygon(0 40%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        />

        {/* Centered 2-Column Stage Container */}
        <div className="relative z-20 mx-auto w-full max-w-[92rem] px-6 pb-16 pt-36 sm:px-10 sm:pt-40 lg:px-10 lg:pb-12 lg:pt-[132px] xl:px-12 xl:pb-14 xl:pt-[138px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[515px_1fr] lg:gap-8 xl:grid-cols-[575px_1fr] xl:gap-10">
            {/* Left Side: Asymmetric Founders Portrait Frame + Bold Coral Origami Accents */}
            <div className="relative z-10 mx-auto w-full max-w-[420px] lg:mx-0 lg:ml-3 lg:max-w-[500px] xl:ml-5 xl:max-w-[565px]">
              {/* Mid-Left Coral/Peach Origami Double-Triangle (+18% larger) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 165"
                className="lead-ribbon-reveal pointer-events-none absolute -left-11 top-[28%] z-20 h-auto w-[124px] drop-shadow-[0_10px_18px_rgba(11,31,58,0.16)] sm:-left-12 sm:w-[138px] lg:-left-14 lg:w-[152px] xl:-left-16 xl:w-[172px]"
              >
                <polygon points="52,92 128,92 92,160 16,160" fill="#F4916E" />
                <polygon points="0,0 128,92 52,92" fill="#EC805B" />
                <polygon points="0,0 176,0 128,92" fill="#F8A382" />
              </svg>

              {/* Top-Right Coral/Peach Stepped Double-Triangle (+18% larger) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 130 148"
                className="lead-ribbon-reveal pointer-events-none absolute -right-5 -top-[38px] z-20 h-auto w-[96px] sm:-top-[40px] sm:w-[106px] lg:-right-6 lg:-top-[42px] lg:w-[118px] xl:-top-[46px] xl:w-[132px]"
              >
                <polygon points="81,2 122,58 40,58" fill="#F9A688" />
                <polygon points="6,58 122,58 64,146" fill="#F48A64" />
              </svg>

              <div className="lead-photo-reveal relative z-10 overflow-hidden rounded-tl-[96px] rounded-tr-[4px] rounded-bl-[4px] rounded-br-[54px] bg-[#0B57D0] shadow-[0_24px_54px_rgba(11,87,208,0.22)] sm:rounded-tl-[135px] sm:rounded-br-[68px] xl:rounded-tl-[155px] xl:rounded-br-[74px]">
                <img
                  src="/images/leaders-duo.jpg"
                  alt="Lakshay Gupta and Devesh Agrawal, Co-Founders and Designated Partners of Setuvane International LLP"
                  className="aspect-[0.9/1] h-auto w-full origin-[47%_76%] scale-[1.18] select-none object-cover object-[48%_78%]"
                />
              </div>
            </div>

            {/* Right Side: Editorial Typography Hierarchy + Overlapping Translucent Gold Founders Card */}
            <div className="relative z-20 lg:-mt-2 lg:pl-1 lg:pr-6 xl:-mt-4 xl:pl-2 xl:pr-10">
              {/* Editorial Text Block Shifted Cleanly Clear of Coral Diamond */}
              <div className="lg:pl-3 xl:pl-4">
                {/* 1. Two-Line Airy Intro Eyebrow + Crisp Crimson Underline beneath "by" */}
                <div className="lead-mask-reveal">
                  <p className="font-sans text-[27px] font-light leading-[1.2] tracking-[0.095em] text-[#43227B] sm:text-[31px] xl:text-[34px]">
                    <span className="block">Words of Wisdom</span>
                    <span className="block">by our leadership partners</span>
                  </p>
                  <span
                    aria-hidden="true"
                    className="lead-bar-draw mt-1.5 block h-[2.5px] w-[28px] bg-[#A61C28]"
                  />
                </div>

                {/* 2. Two-Tone Quote Headline with Hanging Quote Mark */}
                <h2
                  id="leadership-heading"
                  className="lead-mask-reveal mt-3.5 font-sans font-extrabold leading-[1.04] lg:-ml-[0.38em]"
                  style={{
                    fontSize: 'clamp(2.55rem, 2.05rem + 1.85vw, 3.85rem)',
                  }}
                >
                  <span className="block uppercase tracking-[0.015em] text-[#431C7A]">
                    &ldquo;TRUST COMES
                  </span>
                  <span className="block tracking-[-0.015em] text-[#D9B675] lg:pl-[1.06em]">
                    before trade<span className="-ml-[0.04em]">.</span>
                    <span className="-ml-[0.03em]">&rdquo;</span>
                  </span>
                </h2>

                {/* 3. Larger, Wider 4-Line Editorial Body Paragraph Aligned Under "before" */}
                <p className="lead-mask-reveal mt-4 max-w-[445px] font-sans text-[18px] font-normal leading-[1.42] tracking-[-0.005em] text-[#43227B] sm:text-[19px] lg:ml-[1.9rem] xl:ml-[2.1rem] xl:text-[20px]">
                  At Setuvane International LLP, we stand personally behind every
                  consignment, delivering clarity, compliance, and reliability from
                  origin to port.
                </p>
              </div>

              {/* 4. Larger, Taller Translucent Mustard-Gold Founders Card Overlapping Portrait + Larger Cobalt Leaf */}
              <div className="relative z-30 mt-7 max-w-[775px] lg:-ml-[135px] xl:-ml-[150px]">
                {/* Vibrant Blue Leaf Accent (+18% larger) Peeking Behind Top-Right Corner of Gold Card */}
                <div
                  aria-hidden="true"
                  className="lead-ribbon-reveal pointer-events-none absolute -top-9 -right-6 z-20 h-[74px] w-[72px] rounded-tr-[36px] rounded-bl-[36px] bg-[#1E22E8]"
                />

                <div className="lead-mask-reveal relative z-30 rounded-[28px] bg-[#F4C653]/[0.86] px-8 py-5 shadow-[0_16px_38px_rgba(11,31,58,0.13)] sm:px-10 sm:py-6">
                  <div className="grid grid-cols-1 divide-y divide-[#946E15]/30 lg:grid-cols-2 lg:divide-x lg:divide-y-0 lg:divide-[#946E15]/35">
                    {FOUNDERS.map((founder, idx) => {
                      const isRevealed = activeFounder === founder.name;
                      return (
                        <div
                          key={founder.name}
                          onMouseEnter={() => setActiveFounder(founder.name)}
                          onMouseLeave={() =>
                            setActiveFounder((prev) =>
                              prev === founder.name ? null : prev
                            )
                          }
                          onFocus={() => setActiveFounder(founder.name)}
                          onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) {
                              setActiveFounder((prev) =>
                                prev === founder.name ? null : prev
                              );
                            }
                          }}
                          className={`group cursor-pointer ${
                            idx === 1
                              ? 'pt-4 lg:pt-0 lg:pl-8'
                              : 'pb-4 lg:pb-0 lg:pr-8'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="grid flex-1 items-center overflow-hidden">
                              <span
                                aria-hidden={isRevealed}
                                onClick={() =>
                                  setActiveFounder((prev) =>
                                    prev === founder.name ? null : founder.name
                                  )
                                }
                                className={`[grid-area:1/1] text-left font-sans text-[19px] font-bold tracking-[-0.015em] text-[#0B1F3A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:text-[21px] ${
                                  isRevealed
                                    ? 'pointer-events-none -translate-y-2.5 scale-[0.96] opacity-0'
                                    : 'translate-y-0 scale-100 opacity-100'
                                }`}
                              >
                                {founder.name}
                              </span>

                              <a
                                href={`mailto:${founder.email}`}
                                aria-label={`Email ${founder.name} at ${founder.email}`}
                                className={`[grid-area:1/1] inline-flex items-center gap-1.5 font-sans text-[15.5px] font-bold tracking-[-0.01em] text-[#0B1F3A] underline decoration-[#A61C28]/70 underline-offset-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A61C28] focus-visible:outline-none motion-reduce:transition-none xl:text-[17px] ${
                                  isRevealed
                                    ? 'translate-y-0 scale-100 opacity-100'
                                    : 'pointer-events-none translate-y-2.5 scale-[0.95] opacity-0'
                                }`}
                              >
                                <Mail
                                  className="h-4 w-4 shrink-0 text-[#A61C28]"
                                  aria-hidden="true"
                                />
                                <span className="truncate">{founder.email}</span>
                              </a>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setActiveFounder((prev) =>
                                  prev === founder.name ? null : founder.name
                                )
                              }
                              aria-expanded={isRevealed}
                              aria-label={
                                isRevealed
                                  ? `Email ${founder.name}`
                                  : `Reveal email for ${founder.name}`
                              }
                              className={`inline-flex h-[25px] w-[25px] shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-1 ${
                                isRevealed
                                  ? 'translate-x-[2px] border-[#0B1F3A] bg-[#0B1F3A] text-white'
                                  : 'border-[#0B1F3A]/80 text-[#0B1F3A]'
                              }`}
                            >
                              <svg
                                viewBox="0 0 16 16"
                                className="h-3.5 w-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M3 8h10" />
                                <path d="m9 4 4 4-4 4" />
                              </svg>
                            </button>
                          </div>

                          <p className="mt-1 font-sans text-[14.5px] font-medium leading-snug text-[#1E293B] lg:whitespace-nowrap xl:text-[15.5px]">
                            {founder.role}
                          </p>
                          <span
                            aria-hidden="true"
                            className={`lead-bar-draw mt-2.5 block h-[2.5px] bg-[#A61C28] transition-all duration-300 ${
                              isRevealed ? 'w-[58px]' : 'w-[42px]'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Common Founders Email Directly Under Right End of Gold Card */}
                <div className="lead-mask-reveal mt-3 flex justify-end pr-1">
                  <a
                    href="mailto:founders@setuvane.com"
                    className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-semibold text-[#43227B] transition-colors duration-150 hover:text-[#A61C28] focus-visible:outline-none focus-visible:underline sm:text-[14px]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#A61C28]" aria-hidden="true" />
                    <span>founders@setuvane.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Royal Blue to Deep Navy Corporate Footer & Direct Desk (#contact) */}
      <footer
        id="contact"
        className="relative z-10 border-t border-white/15 text-white"
        style={{
          background:
            'linear-gradient(180deg, #0B57D0 0%, #0E295E 32%, #07162C 100%)',
        }}
      >
        <div className="mx-auto w-full max-w-[92rem] px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.95fr_1.15fr] lg:gap-10">
            {/* Brand Summary + White S-Bridge Emblem */}
            <div className="footer-col-reveal">
              <a
                href="#top"
                onClick={(e) =>
                  onNavigate?.(e, { label: 'Home', href: '#top' })
                }
                className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img
                  src="/images/setuvane-logo-white.png"
                  alt="Setuvane International LLP logo"
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <span className="flex flex-col leading-[1.15]">
                  <span className="font-sans text-[0.95rem] font-bold uppercase tracking-[0.14em] text-white">
                    SETUVANE
                  </span>
                  <span className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.14em] text-slate-300">
                    INTERNATIONAL LLP
                  </span>
                </span>
              </a>

              <p className="mt-3.5 max-w-[34ch] font-sans text-[0.82rem] leading-[1.6] text-slate-300/90">
                Connecting quality Indian products with global markets through
                vetted partnerships, statutory compliance, and dependable export
                execution.
              </p>
            </div>

            {/* Navigation Column */}
            <nav aria-label="Footer navigation" className="footer-col-reveal">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300/75">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 font-sans text-[0.82rem]">
                {FOOTER_EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => onNavigate?.(e, link)}
                      className="text-slate-200/90 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Export Portfolio Column */}
            <div className="footer-col-reveal">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300/75">
                Export Portfolio
              </h3>
              <ul className="mt-3 space-y-2 font-sans text-[0.82rem]">
                {FOOTER_PORTFOLIO_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) =>
                        onNavigate?.(e, { label: 'Products', href: item.href })
                      }
                      className="text-slate-200/90 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Column */}
            <div className="footer-col-reveal lg:pr-20 xl:pr-24">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300/75">
                Global Trade Desk
              </h3>
              <ul className="mt-3 space-y-2.5 font-sans text-[0.82rem] text-slate-200/90">
                <li>
                  <a
                    href="mailto:founders@setuvane.com"
                    className="inline-flex items-center gap-2.5 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#C5A059]"
                      aria-hidden="true"
                    />
                    <span>founders@setuvane.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@setuvane.com"
                    className="inline-flex items-center gap-2.5 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#C5A059]"
                      aria-hidden="true"
                    />
                    <span>info@setuvane.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919876543210"
                    className="inline-flex items-center gap-2.5 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#C5A059]"
                      aria-hidden="true"
                    />
                    <span>+91 98765 43210</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300/85">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <span>India &bull; Pan-India Sourcing &amp; Port Dispatch</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Motto Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-4 font-sans text-[0.74rem] text-slate-300/75 sm:flex-row sm:items-center lg:pr-20 xl:pr-24">
            <p>
              &copy; {new Date().getFullYear()} Setuvane International LLP. All
              rights reserved.
            </p>
            <p className="uppercase tracking-[0.06em] text-slate-300/70">
              Value That Travels &bull; Trust That Lasts
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
