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
  { label: 'Industrial Thermal Coal', href: '#products', productId: 'coal' },
  { label: 'GI-Origin Foxnuts', href: '#products', productId: 'foxnut' },
  { label: 'Fresh Fruits & Vegetables', href: '#products', productId: 'produce' },
  { label: 'Cotton Textiles', href: '#products', productId: 'textile' },
  { label: 'Pure Heritage Silk', href: '#products', productId: 'silk' },
  { label: 'Single-Origin Spices', href: '#products', productId: 'spices' },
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

export default function LeadershipFooterSection({ onNavigate, onSelectProduct }) {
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
      gsap.set(sectionEl.querySelectorAll('.lead-quote-reveal'), {
        opacity: 1,
        y: 0,
      });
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
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'play none none none',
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
          '.lead-quote-reveal',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: leadEase,
            clearProps: 'transform',
          },
          0.18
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
    <div ref={sectionRef} className="relative w-full overflow-x-clip">
      {/* Main Leadership Stage: Split Royal Blue & Ice-White Canvas with S-Curve Wave */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#F7FAFE] text-[#0B1F3A]"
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

        {/* Tablet Seamless Top Transition from Services & Mobile/Tablet Bottom Wave (< 1024px) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-16 bg-gradient-to-b from-white via-[#F7FAFE]/90 to-transparent md:block lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[#0B57D0] lg:hidden"
          style={{
            clipPath: 'polygon(0 40%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        />

        {/* Centered 2-Column Stage Container */}
        <div className="relative z-20 mx-auto w-full max-w-[92rem] px-4 pb-16 pt-16 sm:px-6 sm:pt-20 md:pt-28 lg:px-8 lg:pb-12 lg:pt-[132px] xl:px-12 xl:pb-14 xl:pt-[138px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[425px_1fr] lg:gap-7 xl:grid-cols-[575px_1fr] xl:gap-10">
            {/* Left Side: Asymmetric Founders Portrait Frame + Bold Coral Origami Accents */}
            <div className="relative z-10 mx-auto w-full max-w-[380px] sm:max-w-[430px] lg:mx-0 lg:ml-2 lg:max-w-[415px] xl:ml-5 xl:max-w-[565px]">
              {/* Mid-Left 3D Faceted Low-Poly Terracotta-Copper Origami Ribbon */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 175"
                className="lead-ribbon-reveal pointer-events-none absolute -left-3 top-[28%] z-20 h-auto w-[78px] drop-shadow-[0_12px_20px_rgba(11,31,58,0.22)] sm:-left-6 sm:w-[104px] lg:-left-11 lg:top-[30%] lg:w-[128px] xl:-left-[52px] xl:w-[144px]"
              >
                <defs>
                  <linearGradient id={`${uid}-origami-top`} x1="0%" y1="0%" x2="100%" y2="40%">
                    <stop offset="0%" stopColor="#DF9764" />
                    <stop offset="100%" stopColor="#C87A45" />
                  </linearGradient>
                  <linearGradient id={`${uid}-origami-ul`} x1="15%" y1="0%" x2="85%" y2="100%">
                    <stop offset="0%" stopColor="#CB7B45" />
                    <stop offset="100%" stopColor="#B36634" />
                  </linearGradient>
                  <linearGradient id={`${uid}-origami-ml`} x1="0%" y1="0%" x2="90%" y2="100%">
                    <stop offset="0%" stopColor="#BD6E3B" />
                    <stop offset="100%" stopColor="#A3582B" />
                  </linearGradient>
                  <linearGradient id={`${uid}-origami-mid`} x1="20%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stopColor="#B56835" />
                    <stop offset="100%" stopColor="#9C5226" />
                  </linearGradient>
                  <linearGradient id={`${uid}-origami-rw`} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#A85D2E" />
                    <stop offset="100%" stopColor="#B66937" />
                  </linearGradient>
                  <linearGradient id={`${uid}-origami-fl`} x1="80%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#DF9764" />
                    <stop offset="100%" stopColor="#C67843" />
                  </linearGradient>
                  <linearGradient id={`${uid}-origami-fr`} x1="0%" y1="0%" x2="100%" y2="80%">
                    <stop offset="0%" stopColor="#9A5126" />
                    <stop offset="100%" stopColor="#7C3C18" />
                  </linearGradient>
                </defs>

                {/* Lower-Left 3D Beveled Flap */}
                <polygon
                  points="60,102 56,144 20,168"
                  fill={`url(#${uid}-origami-fl)`}
                  stroke="#CC7E49"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="20,168 56,144 92,168"
                  fill="#B86B39"
                  stroke="#B86B39"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="60,102 92,168 56,144"
                  fill={`url(#${uid}-origami-fr)`}
                  stroke="#8C4620"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />

                {/* Upper-Left & Mid Fold Planes */}
                <polygon
                  points="4,12 122,94 60,102"
                  fill={`url(#${uid}-origami-ml)`}
                  stroke="#AE6131"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="60,102 122,94 92,168"
                  fill={`url(#${uid}-origami-mid)`}
                  stroke="#A85B2C"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="4,12 114,38 122,94"
                  fill={`url(#${uid}-origami-ul)`}
                  stroke="#BE703C"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />

                {/* Top Sunlit Bevel & Right Shaded Wing */}
                <polygon
                  points="4,12 176,12 114,38"
                  fill={`url(#${uid}-origami-top)`}
                  stroke="#D48854"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="114,38 176,12 122,94"
                  fill="#B56836"
                  stroke="#B56836"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="176,12 122,94 92,168"
                  fill={`url(#${uid}-origami-rw)`}
                  stroke="#AD6030"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Top-Right 3D Faceted Copper-Terracotta Pyramid Pair */}
              <svg
                aria-hidden="true"
                viewBox="0 0 130 152"
                className="lead-ribbon-reveal pointer-events-none absolute -right-5 -top-[38px] z-20 h-auto w-[96px] drop-shadow-[0_10px_18px_rgba(11,31,58,0.18)] sm:-top-[40px] sm:w-[106px] lg:-right-6 lg:-top-[42px] lg:w-[118px] xl:-top-[46px] xl:w-[132px]"
              >
                <defs>
                  <linearGradient id={`${uid}-pyr-tl`} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#BA6C39" />
                    <stop offset="100%" stopColor="#A65A2B" />
                  </linearGradient>
                  <linearGradient id={`${uid}-pyr-tr`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#DF9764" />
                    <stop offset="100%" stopColor="#CA7C48" />
                  </linearGradient>
                  <linearGradient id={`${uid}-pyr-tb`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A05528" />
                    <stop offset="100%" stopColor="#8E471E" />
                  </linearGradient>
                  <linearGradient id={`${uid}-pyr-bt`} x1="0%" y1="0%" x2="100%" y2="60%">
                    <stop offset="0%" stopColor="#DF9764" />
                    <stop offset="100%" stopColor="#C47542" />
                  </linearGradient>
                  <linearGradient id={`${uid}-pyr-bl`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A4592B" />
                    <stop offset="100%" stopColor="#8A441B" />
                  </linearGradient>
                  <linearGradient id={`${uid}-pyr-br`} x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#CB7D49" />
                    <stop offset="100%" stopColor="#B36634" />
                  </linearGradient>
                </defs>

                {/* Upper Stepped 3D Tetrahedron */}
                <polygon
                  points="82,2 82,34 38,58"
                  fill={`url(#${uid}-pyr-tl)`}
                  stroke="#B06332"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="82,2 126,58 82,34"
                  fill={`url(#${uid}-pyr-tr)`}
                  stroke="#D38753"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="38,58 82,34 126,58"
                  fill={`url(#${uid}-pyr-tb)`}
                  stroke="#974E23"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />

                {/* Lower Wide Inverted 3D Tetrahedron */}
                <polygon
                  points="4,58 126,58 64,102"
                  fill={`url(#${uid}-pyr-bt)`}
                  stroke="#CF824E"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="4,58 64,102 64,148"
                  fill={`url(#${uid}-pyr-bl)`}
                  stroke="#974E23"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="126,58 64,148 64,102"
                  fill={`url(#${uid}-pyr-br)`}
                  stroke="#BE703D"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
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
            <div className="relative z-20 lg:mt-0 lg:pl-1 lg:pr-6 xl:-mt-1 xl:pl-2 xl:pr-10">
              {/* Editorial Text Block: Centered on Mobile/Tablet, Left Alignment Axis on Desktop */}
              <div className="flex flex-col items-center text-center lg:block lg:pl-8 lg:text-left xl:pl-10">
                {/* 1. Two-Line Airy Intro Eyebrow + Crisp Crimson Underline */}
                <div className="lead-mask-reveal">
                  <p className="font-sans text-[19px] font-light leading-[1.24] tracking-[0.065em] text-[#1E3A5F] sm:text-[26px] sm:tracking-[0.095em] lg:text-[31px] xl:text-[34px]">
                    <span className="block">Words of Wisdom</span>
                    <span className="block">by our leadership partners</span>
                  </p>
                  <span
                    aria-hidden="true"
                    className="lead-bar-draw mx-auto mt-2 block h-[2.5px] w-[28px] bg-[#A61C28] lg:mx-0"
                  />
                </div>

                {/* 2. Two-Tone Quote Headline with Single Hanging Opening Quote on Desktop */}
                <h2
                  id="leadership-heading"
                  className="lead-quote-reveal relative mt-4 font-sans font-extrabold leading-[1.06] sm:mt-6"
                  style={{
                    fontSize: 'clamp(1.85rem, 1.35rem + 2.4vw, 3.85rem)',
                  }}
                >
                  <span className="relative block uppercase tracking-[0.015em] text-[#0B1F3A]">
                    <span className="lg:absolute lg:right-full lg:pr-[0.04em]">
                      &ldquo;
                    </span>
                    TRUST COMES
                  </span>
                  <span className="block tracking-[-0.015em] text-[#C5A059]">
                    before trade<span className="-ml-[0.04em]">.</span>
                    <span className="-ml-[0.03em]">&rdquo;</span>
                  </span>
                </h2>

                {/* 3. Larger, Wider 4-Line Editorial Body Paragraph */}
                <p className="lead-mask-reveal mx-auto mt-4 max-w-[360px] font-sans text-[15.5px] font-normal leading-[1.48] tracking-[-0.005em] text-[#334155] sm:mt-5 sm:max-w-[445px] sm:text-[18px] xl:text-[20px] lg:mx-0">
                  At Setuvane International LLP, we stand personally behind every
                  consignment, delivering clarity, compliance, and reliability from
                  origin to port.
                </p>
              </div>

              {/* 4. Larger, Taller Translucent Mustard-Gold Founders Card Overlapping Portrait + Royal Blue Leaf */}
              <div className="relative z-30 mt-5 max-w-[775px] sm:mt-6 lg:-ml-[110px] xl:-ml-[150px]">
                {/* Royal Blue Leaf Accent Peeking Behind Top-Right Corner of Gold Card */}
                <div
                  aria-hidden="true"
                  className="lead-ribbon-reveal pointer-events-none absolute -top-6 right-2 z-20 h-[56px] w-[54px] rounded-tr-[28px] rounded-bl-[28px] bg-[#0057EB] sm:-right-4 sm:-top-7 sm:h-[66px] sm:w-[64px] sm:rounded-tr-[32px] sm:rounded-bl-[32px] md:hidden lg:block lg:-right-6 lg:-top-9 lg:h-[74px] lg:w-[72px] lg:rounded-tr-[36px] lg:rounded-bl-[36px]"
                />

                <div className="lead-mask-reveal relative z-30 rounded-[24px] bg-[#F4C653]/[0.86] px-5 py-4 shadow-[0_16px_38px_rgba(11,31,58,0.13)] sm:rounded-[28px] sm:px-8 sm:py-5 lg:px-10 lg:py-6">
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
                          className={`group cursor-pointer ${idx === 1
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
                                className={`[grid-area:1/1] text-left font-sans text-[19px] font-bold tracking-[-0.015em] text-[#0B1F3A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:text-[21px] ${isRevealed
                                  ? 'pointer-events-none -translate-y-2.5 scale-[0.96] opacity-0'
                                  : 'translate-y-0 scale-100 opacity-100'
                                  }`}
                              >
                                {founder.name}
                              </span>

                              <a
                                href={`mailto:${founder.email}`}
                                aria-label={`Email ${founder.name} at ${founder.email}`}
                                className={`[grid-area:1/1] inline-flex items-center gap-1.5 font-sans text-[15.5px] font-bold tracking-[-0.01em] text-[#0B1F3A] underline decoration-[#A61C28]/70 underline-offset-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#A61C28] focus-visible:outline-none motion-reduce:transition-none xl:text-[17px] ${isRevealed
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

                            {isRevealed ? (
                              <a
                                href={`mailto:${founder.email}`}
                                aria-label={`Email ${founder.name} at ${founder.email}`}
                                className="inline-flex h-9 w-9 shrink-0 translate-x-[2px] items-center justify-center rounded-full border border-[#0B1F3A] bg-[#0B1F3A] text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-1 lg:h-[25px] lg:w-[25px]"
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
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setActiveFounder(founder.name)}
                                aria-expanded={false}
                                aria-label={`Reveal email for ${founder.name}`}
                                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B1F3A]/80 text-[#0B1F3A] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-1 lg:h-[25px] lg:w-[25px]"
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
                            )}
                          </div>

                          <p className="mt-1 font-sans text-[14.5px] font-medium leading-snug text-[#1E293B] xl:whitespace-nowrap xl:text-[15.5px]">
                            {founder.role}
                          </p>
                          <span
                            aria-hidden="true"
                            className={`lead-bar-draw mt-2.5 block h-[2.5px] bg-[#A61C28] transition-all duration-300 ${isRevealed ? 'w-[58px]' : 'w-[42px]'
                              }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Common Founders Email Under Gold Card (Centered on Mobile/Tablet, Right-Aligned on Desktop) */}
                <div className="lead-mask-reveal mt-3 flex justify-center lg:justify-end lg:pr-1">
                  <a
                    href="mailto:founders@setuvane.com"
                    className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-semibold text-[#0B1F3A] transition-colors duration-150 hover:text-[#991B2B] focus-visible:outline-none focus-visible:underline sm:text-[14px]"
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
        className="relative z-10 -mt-[2px] border-0 text-white"
        style={{
          background:
            'linear-gradient(180deg, #0B57D0 0%, #0E295E 32%, #07162C 100%)',
        }}
      >
        <div className="mx-auto w-full max-w-[92rem] px-4 pb-20 pt-8 sm:px-6 md:pb-20 md:pt-10 lg:px-8 lg:py-12 xl:px-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:gap-8 lg:grid-cols-[1.4fr_0.8fr_0.95fr_1.15fr] lg:gap-10">
            {/* Brand Summary + White S-Bridge Emblem */}
            <div className="footer-col-reveal col-span-2 md:col-span-1">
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

              <p className="mt-2.5 max-w-[36ch] font-sans text-xs leading-[1.55] text-slate-300/90 md:mt-3.5 md:max-w-[34ch] md:text-[0.82rem] md:leading-[1.6]">
                Connecting quality Indian products with global markets through
                vetted partnerships, statutory compliance, and dependable export
                execution.
              </p>

              {/* Social Media Links */}
              <div
                aria-label="Connect with Setuvane International LLP on social media"
                className="mt-3.5 flex flex-wrap items-center gap-2 md:mt-5 md:gap-2.5"
              >
                <a
                  href="#contact"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#07162C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-9 sm:w-9"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.51.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  aria-label="Instagram"
                  title="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#07162C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-9 sm:w-9"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  aria-label="Facebook"
                  title="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#07162C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-9 sm:w-9"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.8V5c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V11H7.2v3h2.7v8h3.6z" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#07162C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-9 sm:w-9"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  aria-label="X"
                  title="X"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#07162C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-9 sm:w-9"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <nav aria-label="Footer navigation" className="footer-col-reveal col-span-1">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300/75">
                Navigation
              </h3>
              <ul className="mt-2.5 space-y-2 font-sans text-xs md:mt-3 md:text-[0.82rem]">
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
            <div className="footer-col-reveal col-span-1">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300/75">
                Export Portfolio
              </h3>
              <ul className="mt-2.5 space-y-2 font-sans text-xs md:mt-3 md:text-[0.82rem]">
                {FOOTER_PORTFOLIO_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        onSelectProduct?.(item.productId);
                        onNavigate?.(e, { label: 'Products', href: item.href });
                      }}
                      className="text-slate-200/90 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Column */}
            <div className="footer-col-reveal col-span-2 md:col-span-1 lg:pr-10 xl:pr-24">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300/75">
                Global Trade Desk
              </h3>
              <ul className="mt-2.5 space-y-2 font-sans text-xs text-slate-200/90 md:mt-3 md:space-y-2.5 md:text-[0.82rem]">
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
                <li className="flex items-start gap-2.5 text-slate-300/90">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-[1.55]">
                    Patel Nagar, Mugalsarai, Chandauli, Uttar Pradesh, India
                  </address>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Motto Bar */}
          <div className="mt-7 flex flex-col items-start justify-between gap-1.5 border-t border-white/10 pt-3.5 font-sans text-[0.72rem] text-slate-300/75 sm:flex-row sm:items-center md:mt-8 md:gap-2 md:pr-20 md:pt-4 md:text-[0.74rem] lg:pr-20 xl:pr-24">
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
