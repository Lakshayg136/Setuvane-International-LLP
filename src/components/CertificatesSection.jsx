import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ArrowLeft, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const CERTIFICATE_LOGOS = [
  {
    id: 'mca',
    src: '/images/certs/mca.png',
    label: 'Ministry of Corporate Affairs, Government of India',
  },
  {
    id: 'commerce',
    src: '/images/certs/commerce.png',
    label: 'Department of Commerce, Ministry of Commerce and Industry',
  },
  {
    id: 'msme',
    src: '/images/certs/msme.png',
    label: 'Ministry of Micro, Small and Medium Enterprises',
  },
  {
    id: 'income-tax',
    src: '/images/certs/income-tax.png',
    label: 'Income Tax Department, Government of India',
  },
  {
    id: 'dgft',
    src: '/images/certs/dgft.png',
    label: 'Directorate General of Foreign Trade',
  },
  {
    id: 'icegate',
    src: '/images/certs/icegate.png',
    label: 'ICEGATE 2.0 Indian Customs National Trade Portal',
  },
  {
    id: 'fieo',
    src: '/images/certs/fieo.png',
    label: 'Federation of Indian Export Organisations',
  },
  {
    id: 'ecgc',
    src: '/images/certs/ecgc.png',
    label: 'ECGC Export Credit Guarantee Corporation',
  },
  {
    id: 'apeda',
    src: '/images/certs/apeda.png',
    label: 'APEDA Agricultural and Processed Food Products Export Development Authority',
  },
  {
    id: 'fssai',
    src: '/images/certs/fssai.png',
    label: 'FSSAI Food Safety and Standards Authority of India',
  },
  {
    id: 'gstn',
    src: '/images/certs/gstn.png',
    label: 'GSTN Goods and Services Tax Network',
  },
  {
    id: 'spices-board',
    src: '/images/certs/spices-board.png',
    label: 'Spices Board India, Ministry of Commerce and Industry',
  },
  {
    id: 'startup-india',
    src: '/images/certs/startup-india.png',
    label: 'Startup India Recognized Enterprise',
  },
];

function CertificateLogoCard({ logo, hidden = false }) {
  return (
    <article
      aria-label={hidden ? undefined : logo.label}
      aria-hidden={hidden || undefined}
      className="flex aspect-[1.52/1] w-[195px] shrink-0 items-center justify-center rounded-[10px] border border-[#1D4ED8]/45 bg-white px-4 py-3 shadow-[0_8px_22px_rgba(11,25,44,0.07)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0057EB]/75 hover:shadow-[0_14px_28px_rgba(11,25,44,0.12)] sm:w-[220px] sm:px-5 sm:py-3.5 lg:w-[222px] xl:w-[242px]"
    >
      <img
        src={logo.src}
        alt={hidden ? '' : logo.label}
        loading="lazy"
        draggable={false}
        className="max-h-full max-w-full select-none object-contain"
      />
    </article>
  );
}

export default function CertificatesSection() {
  const [activeDot, setActiveDot] = useState(0);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const firstGroupRef = useRef(null);
  const offsetRef = useRef(0);
  const targetNudgeRef = useRef(0);
  const isPausedRef = useRef(false);
  const oneSetWidthRef = useRef(0);
  const activeDotRef = useRef(0);
  const uid = useId().replace(/:/g, '');
  const topHexClipId = `cert-hex-top-${uid}`;
  const botHexClipId = `cert-hex-bot-${uid}`;

  // Scroll-triggered architectural entrance choreography (re-triggers cleanly on scroll)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(sectionEl.querySelectorAll('.cert-reveal'), {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
      gsap.set(sectionEl.querySelectorAll('.cert-rule-reveal'), {
        scaleY: 1,
        opacity: 1,
      });
      return undefined;
    }

    const certEase = CustomEase.create('cert-editorial', '0.16, 1, 0.28, 1');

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
        '.cert-bg-reveal',
        { scale: 1.08, opacity: 0 },
        {
          scale: 1,
          opacity: 0.42,
          duration: 1.1,
          ease: certEase,
          clearProps: 'transform',
        },
        0
      )
        .fromTo(
          '.cert-banner-sweep',
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.72,
            ease: certEase,
            clearProps: 'clipPath',
          },
          0.02
        )
        .fromTo(
          '.cert-banner-stripe',
          { x: -44, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: certEase,
            clearProps: 'transform',
          },
          0.14
        )
        .fromTo(
          '.cert-banner-line',
          { clipPath: 'inset(100% 0% 0% 0%)', y: 18, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: certEase,
            clearProps: 'clipPath,transform',
          },
          0.18
        )
        .fromTo(
          '.cert-hex-bot',
          { x: 48, scale: 0.9, opacity: 0, transformOrigin: 'center center' },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: certEase,
            clearProps: 'transform',
          },
          0.12
        )
        .fromTo(
          '.cert-hex-top',
          { x: 38, y: -16, scale: 0.88, opacity: 0, transformOrigin: 'center center' },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: certEase,
            clearProps: 'transform',
          },
          0.26
        )
        .fromTo(
          '.cert-logo-wave',
          { y: 24, scale: 0.9, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.52,
            stagger: 0.045,
            ease: certEase,
            clearProps: 'transform',
          },
          0.22
        )
        .fromTo(
          '.cert-card-reveal',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.64,
            stagger: 0.1,
            ease: certEase,
            clearProps: 'transform',
          },
          0.28
        )
        .fromTo(
          '.cert-rule-reveal',
          { scaleY: 0, opacity: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.55,
            ease: certEase,
            clearProps: 'transform',
          },
          0.46
        );
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  // Measure group width + run smooth continuous marquee with arrow/dot step blending
  useEffect(() => {
    const trackEl = trackRef.current;
    const groupEl = firstGroupRef.current;
    if (!trackEl || !groupEl) return undefined;

    const measure = () => {
      oneSetWidthRef.current = groupEl.getBoundingClientRect().width;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(groupEl);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 34;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const setW = oneSetWidthRef.current;
      if (setW > 0) {
        if (!prefersReducedMotion && !isPausedRef.current) {
          offsetRef.current += SPEED_PX_PER_SEC * dt;
        }

        // Exponentially ease manual arrow/dot nudges into continuous scroll
        if (Math.abs(targetNudgeRef.current) > 0.25) {
          const step = targetNudgeRef.current * Math.min(1, dt * 11);
          offsetRef.current += step;
          targetNudgeRef.current -= step;
        } else if (targetNudgeRef.current !== 0) {
          offsetRef.current += targetNudgeRef.current;
          targetNudgeRef.current = 0;
        }

        // Seamless wrap in both directions
        offsetRef.current = ((offsetRef.current % setW) + setW) % setW;
        trackEl.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

        const stepPx = setW / CERTIFICATE_LOGOS.length;
        const currentIdx =
          Math.round(offsetRef.current / stepPx) % CERTIFICATE_LOGOS.length;
        if (currentIdx !== activeDotRef.current) {
          activeDotRef.current = currentIdx;
          setActiveDot(currentIdx);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const stepCarousel = useCallback((direction) => {
    const setW = oneSetWidthRef.current;
    if (!setW) return;
    const stepPx = setW / CERTIFICATE_LOGOS.length;
    targetNudgeRef.current += direction * stepPx;
  }, []);

  const jumpToLogo = useCallback((idx) => {
    const setW = oneSetWidthRef.current;
    if (!setW) return;
    const stepPx = setW / CERTIFICATE_LOGOS.length;
    const targetOffset = idx * stepPx;
    let delta = targetOffset - (offsetRef.current % setW);
    if (delta > setW / 2) delta -= setW;
    if (delta < -setW / 2) delta += setW;
    targetNudgeRef.current = delta;
  }, []);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      aria-labelledby="certificates-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#DCE8F6] text-[#111827]"
    >
      {/* Faded Aerial Container Ship Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/cert-ship-bg.jpg"
          alt=""
          loading="lazy"
          className="cert-bg-reveal h-full w-full select-none object-cover object-center opacity-[0.42]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(235, 243, 252, 0.58) 0%, rgba(226, 238, 250, 0.44) 55%, rgba(218, 232, 248, 0.56) 100%)',
          }}
        />
      </div>

      {/* Right-Edge Deep Navy Hexagon Frame Cluster */}
      <div
        aria-hidden="true"
        className="cert-hex-reveal cert-reveal pointer-events-none absolute inset-y-0 right-0 z-20 hidden select-none lg:block"
      >
        <svg
          viewBox="0 0 430 820"
          className="block h-full w-auto"
          preserveAspectRatio="xMaxYMid meet"
        >
          <defs>
            <clipPath id={botHexClipId}>
              <path d="M 313.3,273.5 Q 335.0,261.0 356.7,273.5 L 522.1,369.0 Q 543.7,381.5 543.7,406.5 L 543.7,597.5 Q 543.7,622.5 522.1,635.0 L 356.7,730.5 Q 335.0,743.0 313.3,730.5 L 147.9,635.0 Q 126.3,622.5 126.3,597.5 L 126.3,406.5 Q 126.3,381.5 147.9,369.0 Z" />
            </clipPath>
            <clipPath id={topHexClipId}>
              <path d="M 344.7,100.0 Q 362.0,90.0 379.3,100.0 L 457.3,145.0 Q 474.6,155.0 474.6,175.0 L 474.6,265.0 Q 474.6,285.0 457.3,295.0 L 379.3,340.0 Q 362.0,350.0 344.7,340.0 L 266.7,295.0 Q 249.4,285.0 249.4,265.0 L 249.4,175.0 Q 249.4,155.0 266.7,145.0 Z" />
            </clipPath>
          </defs>

          {/* Top-Right Solid Navy Shoulder Behind CONTACT US Pill */}
          <path
            d="M 406,0 L 430,0 L 430,162 L 328,162 L 328,62 Q 328,45 343,36 Z"
            fill="#041348"
          />

          {/* Bottom-Right Corner Navy Accent */}
          <path
            d="M 376,820 L 376,784 Q 376,768 392,759 L 430,737 L 430,820 Z"
            fill="#041348"
          />

          {/* Lower-Right Larger Rounded Hexagon (Automated Warehouse) */}
          <g className="cert-hex-bot">
            <path
              d="M 309.0,259.0 Q 335.0,244.0 361.0,259.0 L 532.5,358.0 Q 558.4,373.0 558.4,403.0 L 558.4,601.0 Q 558.4,631.0 532.5,646.0 L 361.0,745.0 Q 335.0,760.0 309.0,745.0 L 137.5,646.0 Q 111.6,631.0 111.6,601.0 L 111.6,403.0 Q 111.6,373.0 137.5,358.0 Z"
              fill="#041348"
            />
            <g clipPath={`url(#${botHexClipId})`}>
              <image
                href="/images/cert-hex-warehouse.jpg"
                x="110"
                y="257"
                width="440"
                height="490"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </g>

          {/* Top-Right Smaller Rounded Hexagon (Inspectors - In Front) */}
          <g className="cert-hex-top">
            <path
              d="M 341.2,86.0 Q 362.0,74.0 382.8,86.0 L 467.7,135.0 Q 488.4,147.0 488.4,171.0 L 488.4,269.0 Q 488.4,293.0 467.7,305.0 L 382.8,354.0 Q 362.0,366.0 341.2,354.0 L 256.3,305.0 Q 235.6,293.0 235.6,269.0 L 235.6,171.0 Q 235.6,147.0 256.3,135.0 Z"
              fill="#041348"
            />
            <g clipPath={`url(#${topHexClipId})`}>
              <image
                href="/images/cert-hex-inspectors.jpg"
                x="198"
                y="86"
                width="295"
                height="270"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 flex w-full flex-col justify-center pb-6 pt-[104px] lg:pb-4 lg:pt-[120px]">
        {/* Full-Left-Bleed Royal Cobalt Slanted Banner + Slanted White Accent Bar */}
        <div className="relative w-full">
          <div aria-hidden="true" className="cert-banner-sweep pointer-events-none absolute inset-0">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[94%] sm:w-[84%] lg:w-[68%] xl:w-[64.5%]"
              style={{
                background:
                  'linear-gradient(90deg, #0057EB 0%, #0564FA 72%, #0C6CFF 100%)',
                clipPath: 'polygon(0 0, 86.5% 0, 78% 100%, 0 100%)',
              }}
            />
          </div>
          <div
            aria-hidden="true"
            className="cert-banner-stripe pointer-events-none absolute inset-y-0 left-0 hidden w-[84%] sm:block lg:w-[68%] xl:w-[64.5%]"
            style={{
              background: '#FFFFFF',
              clipPath: 'polygon(86.5% 0, 97.5% 0, 89% 100%, 78% 100%)',
            }}
          />

          <div className="relative mx-auto w-full max-w-[92rem] px-6 py-4 sm:px-10 sm:py-5 lg:px-14 lg:py-[1.15rem] lg:pr-[360px] xl:pr-[415px]">
            <h2
              id="certificates-heading"
              className="font-sans font-extrabold leading-[1.03] tracking-[-0.025em] text-white"
              style={{
                fontSize: 'clamp(2.15rem, 1.35rem + 2.45vw, 3.45rem)',
              }}
            >
              <span className="cert-banner-line block">Built on Trust</span>
              <span className="cert-banner-line block">
                Backed by{' '}
                <span className="text-[#FFC114]">Credentials</span>
              </span>
            </h2>
          </div>
        </div>

        {/* Full-Width Continuous Seamless Marquee (Centered Across Warehouse Hexagon Mid-Height) */}
        <div
          aria-label="Certifications and statutory associations"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          className="cert-card-reveal cert-reveal relative mt-10 w-full overflow-hidden py-2 lg:mt-14 xl:mt-16"
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            <div
              ref={firstGroupRef}
              className="flex items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
            >
              {CERTIFICATE_LOGOS.map((logo) => (
                <div key={logo.id} className="cert-logo-wave shrink-0">
                  <CertificateLogoCard logo={logo} />
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex items-center gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6"
            >
              {CERTIFICATE_LOGOS.map((logo) => (
                <CertificateLogoCard key={`${logo.id}-dup`} logo={logo} hidden />
              ))}
            </div>
          </div>
        </div>

        {/* Circular Arrow Buttons + Dot Indicator Track */}
        <div className="mx-auto w-full max-w-[92rem] px-6 sm:px-10 lg:px-14 lg:pr-[330px] xl:pr-[380px]">
          <div className="cert-card-reveal cert-reveal mt-3 flex items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Previous certification logo"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#041348]/40 bg-transparent text-[#041348]/75 transition-all duration-150 hover:border-[#041348] hover:bg-[#041348]/5 hover:text-[#041348] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#041348]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <div
              role="tablist"
              aria-label="Select certification position"
              className="flex items-center gap-1.5"
            >
              {CERTIFICATE_LOGOS.map((logo, idx) => {
                const isActive = idx === activeDot;
                return (
                  <button
                    key={logo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={logo.label}
                    onClick={() => jumpToLogo(idx)}
                    className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#041348] ${isActive
                      ? 'w-7 bg-[#041348]'
                      : 'w-2 bg-[#041348]/25 hover:bg-[#041348]/55'
                      }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Next certification logo"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#041348] bg-transparent text-[#041348] transition-all duration-150 hover:bg-[#041348] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#041348]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          {/* Left Vertical Crimson Bar + Compliance Statement */}
          <div className="cert-card-reveal cert-reveal mt-5 flex max-w-[840px] items-stretch gap-4 sm:gap-5 lg:mt-7 xl:max-w-[900px]">
            <div
              aria-hidden="true"
              className="cert-rule-reveal w-[3.5px] shrink-0 rounded-full bg-[#9E2231]"
            />
            <p className="font-sans text-[1.05rem] font-normal leading-[1.48] tracking-[-0.01em] text-[#1E293B] sm:text-[1.18rem] xl:text-[1.28rem]">
              At Setuvane International LLP, we uphold the highest standards of
              compliance and transparency in our business practices.
            </p>
          </div>

          {/* Mobile / Tablet Compact Dual Hexagon Preview (< 1024px) */}
          <div className="mt-8 grid grid-cols-2 gap-3 lg:hidden">
            <div className="overflow-hidden rounded-2xl border-[4px] border-[#041348] bg-[#041348] shadow-md">
              <img
                src="/images/cert-hex-inspectors.jpg"
                alt="Export quality inspectors verifying container shipment"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-[4px] border-[#041348] bg-[#041348] shadow-md">
              <img
                src="/images/cert-hex-warehouse.jpg"
                alt="Automated export warehouse operations"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
