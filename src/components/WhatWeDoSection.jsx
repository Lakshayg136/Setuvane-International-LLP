import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ArrowRight, ArrowUpRight, Globe, ShoppingCart, Tag, Truck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const PILLARS = [
  {
    id: 'brokerage',
    orderDelay: 0,
    Icon: Truck,
    iconClass: 'h-[26px] w-[26px] xl:h-[28px] xl:w-[28px]',
    iconStrokeWidth: 1.65,
    titleLines: ['Trade Brokerage', '& Logistics'],
    label: 'Trade Brokerage & Logistics',
    summary:
      'Commission agency, customs clearance, and end-to-end freight coordination.',
    tabletHeightClass: 'md:h-48',
    desktopHeightClass: 'lg:h-[168px] xl:h-[188px]',
  },
  {
    id: 'processing',
    orderDelay: 0.36,
    Icon: Tag,
    titleLines: ['Processing, Grading', '& Private Label'],
    label: 'Processing, Grading & Private Label',
    summary:
      'Sorting, roasting, custom packaging, and OEM branding.',
    tabletHeightClass: 'md:h-48',
    desktopHeightClass: 'lg:h-[238px] xl:h-[268px]',
  },
  {
    id: 'import-export',
    orderDelay: 0.72,
    Icon: Globe,
    titleLines: ['Global Import', '& Export'],
    label: 'Global Import & Export',
    summary:
      'Direct cross-border sourcing and compliant international trade.',
    tabletHeightClass: 'md:h-48',
    desktopHeightClass: 'lg:h-[308px] xl:h-[344px]',
  },
  {
    id: 'distribution',
    orderDelay: 1.08,
    Icon: ShoppingCart,
    titleLines: ['Wholesale, Retail &', 'E-Commerce'],
    label: 'Wholesale, Retail & E-Commerce',
    summary:
      'Bulk B2B supply for stockists, retail chains, and online marketplaces.',
    tabletHeightClass: 'md:h-48',
    desktopHeightClass: 'lg:h-[198px] xl:h-[224px]',
  },
];

export default function WhatWeDoSection({ onRequestQuote }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  // Sync mobile horizontal swipe position with minimal pagination dots
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return undefined;

    const cards = Array.from(trackEl.querySelectorAll('[data-wwd-pillar]'));
    if (!cards.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number(entry.target.getAttribute('data-wwd-index'));
            if (!Number.isNaN(idx)) {
              setActiveMobileIndex(idx);
            }
          }
        });
      },
      { root: trackEl, threshold: 0.55 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const scrollToMobilePillar = (idx) => {
    const trackEl = trackRef.current;
    const target = trackEl?.querySelector(`[data-wwd-index="${idx}"]`);
    if (!trackEl || !target) return;
    const left =
      target.offsetLeft - (trackEl.clientWidth - target.clientWidth) / 2;
    trackEl.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    setActiveMobileIndex(idx);
  };

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(sectionEl.querySelectorAll('.wwd-head-reveal'), {
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
      gsap.set(sectionEl.querySelectorAll('[data-wwd-column]'), {
        yPercent: 0,
        scale: 1,
        opacity: 1,
      });
      gsap.set(sectionEl.querySelectorAll('[data-wwd-text]'), {
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
        opacity: 1,
      });
      return undefined;
    }

    const heavyStoneEase = CustomEase.create(
      'wwd-heavy-stone',
      '0.16, 1, 0.28, 1'
    );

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
        '.wwd-map-reveal',
        { scale: 1.06, opacity: 0 },
        {
          scale: 1,
          opacity: 0.045,
          duration: 1.05,
          ease: heavyStoneEase,
          clearProps: 'transform',
        },
        0
      ).fromTo(
        '.wwd-head-reveal',
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            y: 16,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: heavyStoneEase,
          },
          0
        );

      PILLARS.forEach((pillar) => {
        const pillarRoot = sectionEl.querySelector(
          `[data-wwd-pillar="${pillar.id}"]`
        );
        if (!pillarRoot) return;

        const colTargets = pillarRoot.querySelector('[data-wwd-column]');
        const textTarget = pillarRoot.querySelector('[data-wwd-text]');
        const iconTarget = pillarRoot.querySelector('.wwd-icon-pop');
        const ruleTarget = pillarRoot.querySelector('.wwd-rule-draw');

        // Column rises straight up out of floor edge
        if (colTargets) {
          tl.fromTo(
            colTargets,
            {
              yPercent: 108,
              scale: 0.95,
              transformOrigin: 'center bottom',
            },
            {
              yPercent: 0,
              scale: 1,
              duration: 0.84,
              ease: heavyStoneEase,
            },
            pillar.orderDelay
          );
        }

        // Masked upward text reveal emerging cleanly above the capital
        if (textTarget) {
          tl.fromTo(
            textTarget,
            {
              clipPath: 'inset(100% 0% 0% 0%)',
              y: 16,
              opacity: 0,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.58,
              ease: heavyStoneEase,
              clearProps: 'clipPath',
            },
            pillar.orderDelay + 0.42
          );
        }

        if (iconTarget) {
          tl.fromTo(
            iconTarget,
            { scale: 0.65, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.52,
              ease: 'back.out(1.7)',
              clearProps: 'transform',
            },
            pillar.orderDelay + 0.46
          );
        }

        if (ruleTarget) {
          tl.fromTo(
            ruleTarget,
            { scaleX: 0, opacity: 0, transformOrigin: 'center center' },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.48,
              ease: heavyStoneEase,
              clearProps: 'transform',
            },
            pillar.orderDelay + 0.54
          );
        }
      });
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="what-we-do"
      ref={sectionRef}
      aria-labelledby="what-we-do-heading"
      className="relative flex w-full flex-col justify-start overflow-hidden bg-gradient-to-b from-[#EDF4FC] via-[#F7FAFE] to-white text-[#0B1F3A] md:min-h-[100svh] md:justify-between"
    >
      {/* Subtle Faint Monochrome World Map Accent on Upper-Right */}
      <img
        src="/images/about-world-map.svg"
        alt=""
        aria-hidden="true"
        className="wwd-map-reveal pointer-events-none absolute -right-12 top-14 hidden w-[56%] max-w-[780px] select-none opacity-[0.045] lg:block"
        style={{ filter: 'brightness(0)' }}
      />

      {/* Split Editorial Header: Services Heading | Right Subtitle + Desktop CTA */}
      <div className="relative z-20 mx-auto w-full max-w-[92rem] px-4 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-[118px] xl:px-14 xl:pt-[128px]">
        <div className="flex flex-col items-center gap-2 text-center sm:gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:text-left">
          <div className="flex flex-col items-center lg:items-start lg:pl-5 xl:pl-7">
            <h2
              id="what-we-do-heading"
              className="wwd-head-reveal flex items-center justify-center gap-3.5 font-sans leading-none tracking-[-0.03em] text-[#0B1F3A] lg:block"
              style={{
                fontSize: 'clamp(2.9rem, 2.05rem + 2.75vw, 4.35rem)',
              }}
            >
              <span
                aria-hidden="true"
                className="h-[2px] w-9 shrink-0 rounded-full bg-[#A61C28] lg:hidden"
              />
              <span className="font-extrabold">Services</span>
              <span
                aria-hidden="true"
                className="h-[2px] w-9 shrink-0 rounded-full bg-[#A61C28] lg:hidden"
              />
            </h2>
          </div>

          <div className="wwd-head-reveal flex max-w-[32rem] flex-col items-center text-center lg:max-w-[24.5rem] lg:items-end lg:text-right xl:max-w-[26.5rem]">
            <p className="font-sans text-[0.96rem] font-normal leading-[1.52] tracking-[-0.01em] text-[#334155] sm:text-[1.02rem] lg:text-[1.04rem]">
              Building global connections through trusted trade, superior quality, and end-to-end solutions.
            </p>
            <button
              type="button"
              onClick={() => onRequestQuote?.('Trade & Services Inquiry')}
              className="group mt-3 hidden min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#991B2B] px-6 py-2 font-sans text-xs font-semibold uppercase tracking-[0.09em] text-white shadow-md transition-all duration-150 hover:scale-[1.02] hover:bg-[#7D1522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B2B] focus-visible:ring-offset-2 md:inline-flex sm:px-7 sm:py-2.5 sm:text-[0.8125rem] lg:mt-3.5"
            >
              <span>Enquire Now</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Borderless Staggered 4-Pillar Architectural Stage: Mobile Horizontal Swipe Strip -> Desktop 4-Column Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[92rem] px-0 pb-0 pt-3 md:overflow-hidden md:px-6 md:pb-0 md:pt-8 lg:mt-4 lg:px-8 lg:pr-[5.5rem] lg:pt-4 xl:mt-6 xl:px-14 xl:pr-[8.5rem] xl:pt-5">
        <div className="relative">
          <div
            ref={trackRef}
            className="no-scrollbar relative z-10 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-[16vw] pb-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-12 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-x-4 xl:gap-x-7"
          >
          {PILLARS.map((pillar, idx) => {
            const isHovered = hoveredId === pillar.id;

            return (
              <div
                key={pillar.id}
                data-wwd-pillar={pillar.id}
                data-wwd-index={idx}
                role="group"
                aria-label={pillar.label}
                onMouseEnter={() => setHoveredId(pillar.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  setHoveredId((prev) => (prev === pillar.id ? null : pillar.id))
                }
                className="group relative flex min-w-[68vw] shrink-0 snap-center cursor-pointer flex-col items-center justify-between self-stretch text-center outline-none md:h-full md:min-w-0 md:shrink"
              >
                {/* Aligned Top Editorial Row: Icon, Title, Crimson Rule & Description */}
                <div
                  data-wwd-text={pillar.id}
                  className="mb-3 px-1 will-change-[clip-path,transform,opacity] md:mb-5 xl:mb-6"
                >
                  <div
                    className={`flex flex-col items-center transition-transform duration-300 ease-out ${isHovered ? '-translate-y-[8px]' : 'translate-y-0'
                      }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`wwd-icon-pop mb-2.5 flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 xl:h-[52px] xl:w-[52px] ${isHovered
                        ? 'bg-[#A61C28] text-white shadow-md'
                        : 'bg-[#0B1F3A] text-white shadow-sm'
                        }`}
                    >
                      <pillar.Icon
                        className={pillar.iconClass ?? 'h-5 w-5 xl:h-[22px] xl:w-[22px]'}
                        strokeWidth={pillar.iconStrokeWidth ?? 1.7}
                      />
                    </div>

                    <h3
                      className={`font-sans text-[1.05rem] font-bold leading-[1.2] tracking-[-0.015em] transition-colors duration-300 sm:text-[1.14rem] xl:text-[1.24rem] ${isHovered ? 'text-[#A61C28]' : 'text-[#0B1F3A]'
                        }`}
                    >
                      {pillar.titleLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </h3>

                    <div
                      aria-hidden="true"
                      className="wwd-rule-draw my-2 h-[1.5px] w-8 rounded-full bg-[#A61C28]"
                    />

                    <p className="mx-auto max-w-[26ch] font-sans text-[0.78rem] leading-[1.45] text-[#334155] sm:text-[0.81rem] xl:text-[0.85rem]">
                      {pillar.summary}
                    </p>
                  </div>
                </div>

                {/* Flush Floor Portal Mask (Compact & Borderless on Mobile, Full Height on Desktop) */}
                <div
                  data-wwd-anchor={pillar.id}
                  className="relative mt-auto flex w-full flex-col items-center justify-end"
                >
                  <div className="pointer-events-none relative z-10 overflow-hidden pt-2 md:-mx-10 md:-mb-5 md:-mt-8 md:px-10 md:pt-11">
                    <div
                      data-wwd-column={pillar.id}
                      className="will-change-transform"
                    >
                      <div
                        className={`pointer-events-auto relative h-32 w-[150px] transition-all duration-300 ease-out will-change-transform md:w-full md:max-w-[186px] lg:max-w-[186px] xl:max-w-[248px] ${pillar.tabletHeightClass} ${pillar.desktopHeightClass} ${isHovered
                          ? '-translate-y-[8px] drop-shadow-[0_18px_28px_rgba(11,31,58,0.16)]'
                          : 'translate-y-0 drop-shadow-[0_6px_14px_rgba(11,31,58,0.07)]'
                          }`}
                      >
                        <div className="h-full w-full overflow-hidden">
                          <img
                            src="/images/ionic-column.png"
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className="block h-auto w-full select-none mix-blend-multiply"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          </div>

          {/* Mobile Next-Pillar Arrow Indicator Above the Blue Bar Right (< 768px) */}
          <button
            type="button"
            onClick={() =>
              scrollToMobilePillar((activeMobileIndex + 1) % PILLARS.length)
            }
            aria-label="Next service pillar"
            className="absolute bottom-3 right-3.5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white/95 text-[#0B1F3A] shadow-[0_4px_14px_rgba(11,31,58,0.16)] backdrop-blur-sm transition-transform duration-150 hover:scale-105 hover:border-[#991B2B]/40 hover:text-[#991B2B] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] md:hidden"
          >
            <ArrowRight
              className="h-[18px] w-[18px]"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Royal Blue Base Bar Beneath Mobile Pillars Holding Enquire CTA (< 768px) */}
        <div className="flex items-center justify-center bg-[#0B57D0] px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => onRequestQuote?.('Trade & Services Inquiry')}
            className="group inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/35 bg-[#991B2B] px-6 py-2 font-sans text-xs font-semibold uppercase tracking-[0.09em] text-white shadow-[0_6px_18px_rgba(11,31,58,0.28)] transition-all duration-150 hover:scale-[1.02] hover:bg-[#7D1522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B57D0]"
          >
            <span>Enquire Now</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
