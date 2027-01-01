import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ArrowRight, Globe, ShoppingCart, Tag, Truck } from 'lucide-react';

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
    desktopHeightClass: 'lg:h-[168px] xl:h-[188px]',
    mobileHeightClass: 'h-[150px] sm:h-[175px]',
  },
  {
    id: 'processing',
    orderDelay: 0.36,
    Icon: Tag,
    titleLines: ['Processing, Grading', '& Private Label'],
    label: 'Processing, Grading & Private Label',
    summary:
      'Sorting, roasting, custom packaging, and OEM branding.',
    desktopHeightClass: 'lg:h-[238px] xl:h-[268px]',
    mobileHeightClass: 'h-[200px] sm:h-[230px]',
  },
  {
    id: 'import-export',
    orderDelay: 0.72,
    Icon: Globe,
    titleLines: ['Global Import', '& Export'],
    label: 'Global Import & Export',
    summary:
      'Direct cross-border sourcing and compliant international trade.',
    desktopHeightClass: 'lg:h-[308px] xl:h-[344px]',
    mobileHeightClass: 'h-[255px] sm:h-[295px]',
  },
  {
    id: 'distribution',
    orderDelay: 1.08,
    Icon: ShoppingCart,
    titleLines: ['Wholesale, Retail &', 'E-Commerce'],
    label: 'Wholesale, Retail & E-Commerce',
    summary:
      'Bulk B2B supply for stockists, retail chains, and online marketplaces.',
    desktopHeightClass: 'lg:h-[198px] xl:h-[224px]',
    mobileHeightClass: 'h-[180px] sm:h-[210px]',
  },
];

export default function WhatWeDoSection({ onRequestQuote }) {
  const [hoveredId, setHoveredId] = useState(null);
  const sectionRef = useRef(null);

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
          start: 'top 76%',
          end: 'bottom 20%',
          toggleActions: 'restart reverse restart reverse',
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
      )
        .fromTo(
          '.wwd-eyebrow-rule',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.62,
            ease: heavyStoneEase,
            clearProps: 'transform',
          },
          0.08
        )
        .fromTo(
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
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#EDF4FC] via-[#F7FAFE] to-white text-[#0B1F3A]"
    >
      {/* Subtle Faint Monochrome World Map Accent on Upper-Right */}
      <img
        src="/images/about-world-map.svg"
        alt=""
        aria-hidden="true"
        className="wwd-map-reveal pointer-events-none absolute -right-12 top-14 hidden w-[56%] max-w-[780px] select-none opacity-[0.045] lg:block"
        style={{ filter: 'brightness(0)' }}
      />

      {/* Split Editorial Header: Left Eyebrow + Services Heading | Right Subtitle + Link */}
      <div className="relative z-20 mx-auto w-full max-w-[92rem] px-6 pt-28 sm:px-10 sm:pt-32 lg:px-14 lg:pt-[118px] xl:pt-[128px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="lg:pl-5 xl:pl-7">
            <div className="wwd-head-reveal flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="wwd-eyebrow-rule h-[1.5px] w-10 shrink-0 rounded-full bg-[#A61C28]"
              />
              <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0B1F3A]">
                Our Capabilities
              </span>
            </div>

            <h2
              id="what-we-do-heading"
              className="wwd-head-reveal mt-2 font-sans leading-none tracking-[-0.03em] text-[#0B1F3A]"
              style={{
                fontSize: 'clamp(2.9rem, 2.05rem + 2.75vw, 4.35rem)',
              }}
            >
              <span className="font-extrabold">Services</span>
            </h2>
          </div>

          <div className="wwd-head-reveal max-w-[32rem] lg:flex lg:max-w-[24.5rem] lg:flex-col lg:items-end lg:text-right xl:max-w-[26.5rem]">
            <p className="font-sans text-[0.96rem] font-normal leading-[1.52] tracking-[-0.01em] text-[#334155] sm:text-[1.02rem] lg:text-[1.04rem]">
              Building global connections through trusted trade, superior quality, and end-to-end solutions.
            </p>
            <button
              type="button"
              onClick={() => onRequestQuote?.('Trade & Services Inquiry')}
              className="group mt-2.5 inline-flex cursor-pointer items-center gap-1.5 font-sans text-[0.84rem] font-semibold tracking-[-0.01em] text-[#991B2B] transition-colors duration-200 hover:text-[#0B1F3A] focus-visible:outline-none focus-visible:underline"
            >
              <span>Request a Quote</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Borderless Staggered 4-Pillar Architectural Stage: Aligned Top Headers + Rising Columns */}
      <div className="relative z-10 mx-auto w-full max-w-[92rem] overflow-hidden px-6 pb-0 pt-8 sm:px-10 lg:mt-4 lg:px-14 lg:pr-[7.5rem] lg:pt-4 xl:mt-6 xl:pr-[8.5rem] xl:pt-5">
        <div className="relative z-10 grid grid-cols-2 items-stretch gap-x-5 gap-y-12 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-5 xl:gap-x-7">
          {PILLARS.map((pillar) => {
            const isHovered = hoveredId === pillar.id;

            return (
              <div
                key={pillar.id}
                data-wwd-pillar={pillar.id}
                role="group"
                aria-label={pillar.label}
                onMouseEnter={() => setHoveredId(pillar.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex h-full cursor-pointer flex-col items-center justify-between text-center outline-none"
              >
                {/* Aligned Top Editorial Row: Icon, Title, Crimson Rule & Description */}
                <div
                  data-wwd-text={pillar.id}
                  className="mb-5 px-1 will-change-[clip-path,transform,opacity] xl:mb-6"
                >
                  <div
                    className={`flex flex-col items-center transition-transform duration-300 ease-out ${isHovered ? '-translate-y-[8px]' : 'translate-y-0'
                      }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`wwd-icon-pop mb-2.5 flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 xl:h-[52px] xl:w-[52px] ${isHovered
                        ? 'bg-[#0B1F3A] text-white shadow-sm'
                        : 'bg-[#F1F5F9] text-[#0B1F3A]'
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

                {/* Flush Floor Portal Mask (No Rings, Attached Cleanly to Bottom Edge) */}
                <div
                  data-wwd-anchor={pillar.id}
                  className="relative mt-auto flex w-full flex-col items-center justify-end"
                >
                  <div className="pointer-events-none relative z-10 -mx-10 -mb-5 -mt-8 overflow-hidden px-10 pt-11">
                    <div
                      data-wwd-column={pillar.id}
                      className="will-change-transform"
                    >
                      <div
                        className={`pointer-events-auto relative w-[158px] transition-all duration-300 ease-out will-change-transform sm:w-[186px] lg:w-[212px] xl:w-[248px] ${pillar.mobileHeightClass} ${pillar.desktopHeightClass} ${isHovered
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
                            className="block h-auto w-full select-none"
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
      </div>
    </section>
  );
}
