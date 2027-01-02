import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, CustomEase);

const PRODUCTS_DATA = [
  {
    id: 'coal',
    name: 'Coal',
    backdropWord: 'COAL',
    category: 'Energy & Minerals',
    headlineTag: 'High-Calorific Industrial Grade',
    description:
      'Carefully graded low-ash Indian thermal coal engineered for steady heat output, low moisture consistency, and dependable bulk vessel dispatch across international ports.',
    highlights: ['Low Ash & Moisture', 'Consistent Sizing', 'Bulk Port Ready'],
    heroImg: '/images/products/hero-coal.png',
    heroAlt: 'Sculptural cluster of premium jet-black anthracite coal',
    gradient:
      'radial-gradient(circle at 52% 46%, #1E3A5F 0%, #0E2240 48%, #041348 100%)',
    glowColor: 'rgba(233, 185, 67, 0.16)',
    accentHex: '#E9B943',
  },
  {
    id: 'foxnut',
    name: 'Foxnut',
    backdropWord: 'FOXNUT',
    category: 'Superfoods & Agro',
    headlineTag: 'GI-Origin Bihar Makhana',
    description:
      'Hand-harvested roasted lotus seeds selected for bold puff diameter, crisp texture, and airtight food-grade export packaging tailored for global wellness brands.',
    highlights: ['Grade 5+ & 6 Suta', '100% Natural', 'Moisture-Locked Pack'],
    heroImg: '/images/products/hero-foxnut.png',
    heroAlt: 'Dark wood bowl brimming with roasted ivory foxnuts',
    gradient:
      'radial-gradient(circle at 52% 46%, #9B6131 0%, #6A3E1B 48%, #381E0A 100%)',
    glowColor: 'rgba(253, 224, 155, 0.18)',
    accentHex: '#FCD34D',
  },
  {
    id: 'produce',
    name: 'Fruits & Vegetables',
    backdropWord: 'FRUITS &\nVEGETABLES',
    category: 'Fresh Agro Produce',
    headlineTag: 'Farm-to-Port Cold Chain',
    description:
      'Vine-ripened Alphonso mangoes, jewel pomegranates, crisp bananas, and seasonal greens sorted at origin and transported under calibrated cold-chain protocols.',
    highlights: ['APEDA Registered', 'Pre-Cooled Lots', 'Air & Reefer Cargo'],
    heroImg: '/images/products/hero-produce.png',
    heroAlt: 'Fresh Indian mangoes, pomegranates, apples, bananas, and greens',
    gradient:
      'radial-gradient(circle at 52% 46%, #208A43 0%, #13612F 48%, #083318 100%)',
    glowColor: 'rgba(163, 230, 53, 0.16)',
    accentHex: '#86EFAC',
  },
  {
    id: 'textile',
    name: 'Textile',
    backdropWord: 'TEXTILE',
    category: 'Apparel & Fabrics',
    headlineTag: 'Combed Cotton & Weaves',
    description:
      'Breathable long-staple Indian cotton, woven linen blends, and indigo twill produced with strict GSM tolerance and colorfast finishing for global garment houses.',
    highlights: ['Custom GSM & Weave', 'Colorfast Dyes', 'Mill-Direct QC'],
    heroImg: '/images/products/hero-textile.png',
    heroAlt: 'Stacked folds of ivory cotton, linen, chambray, and indigo textiles',
    gradient:
      'radial-gradient(circle at 52% 46%, #235BB7 0%, #143D82 48%, #091F4A 100%)',
    glowColor: 'rgba(57, 169, 232, 0.22)',
    accentHex: '#7DD3FC',
  },
  {
    id: 'silk',
    name: 'Silk',
    backdropWord: 'SILK',
    category: 'Luxury Natural Fibers',
    headlineTag: 'Pure Mulberry & Tussar Heritage',
    description:
      'Lustrous Indian mulberry and golden tussar silks woven with signature fluid drape and fine sheen for bespoke fashion ateliers and luxury home furnishings.',
    highlights: ['Pure Mulberry Grade', 'Handloom & Mill', 'Silk Mark Certified'],
    heroImg: '/images/products/hero-silk.png',
    heroAlt: 'Flowing champagne-gold mulberry silk fabric with wooden thread spool',
    gradient:
      'radial-gradient(circle at 52% 46%, #8F1D2C 0%, #5B111C 48%, #2E060C 100%)',
    glowColor: 'rgba(233, 185, 67, 0.2)',
    accentHex: '#FDE68A',
  },
  {
    id: 'spices',
    name: 'Spices',
    backdropWord: 'SPICES',
    category: 'Aromatic Botanicals',
    headlineTag: 'Single-Origin Whole & Ground',
    description:
      'High-curcumin Lakadong & Salem turmeric, crimson Kashmiri chilies, bold green cardamom, and whole peppercorns tested for purity, aroma, and essential oil potency.',
    highlights: ['Spices Board QC', 'High Volatile Oil', 'Lab-Tested Pure'],
    heroImg: '/images/products/hero-spices.png',
    heroAlt: 'Wooden mortar with turmeric, Kashmiri chili, cardamom, and peppercorns',
    gradient:
      'radial-gradient(circle at 52% 46%, #C24A16 0%, #8A2909 48%, #4A1203 100%)',
    glowColor: 'rgba(251, 191, 36, 0.2)',
    accentHex: '#FBBF24',
  },
];

export default function ProductsSection({ requestedProduct, onRequestQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef(null);
  const stageInnerRef = useRef(null);
  const hasSwitchedRef = useRef(false);

  const activeProduct = PRODUCTS_DATA[activeIndex];
  const prevIndex = (activeIndex - 1 + PRODUCTS_DATA.length) % PRODUCTS_DATA.length;
  const nextIndex = (activeIndex + 1) % PRODUCTS_DATA.length;

  const selectProduct = useCallback((nextIdx) => {
    setActiveIndex((curr) => {
      if (curr === nextIdx) return curr;
      hasSwitchedRef.current = true;
      return nextIdx;
    });
  }, []);

  useEffect(() => {
    if (!requestedProduct?.id) return;
    const idx = PRODUCTS_DATA.findIndex((p) => p.id === requestedProduct.id);
    if (idx !== -1) {
      selectProduct(idx);
    }
  }, [requestedProduct, selectProduct]);

  // Architectural scroll-triggered section reveal (re-triggers cleanly on scroll)
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(
        stageEl.querySelectorAll(
          '.products-enter-hero, .products-enter-highlights li, .products-enter-title, .products-enter-copy, .products-enter-controls'
        ),
        { x: 0, y: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
      );
      return undefined;
    }

    const studioEase = CustomEase.create(
      'products-studio-rise',
      '0.16, 1, 0.28, 1'
    );

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top 76%',
          end: 'bottom 20%',
          toggleActions: 'restart reverse restart reverse',
        },
      });

      tl.fromTo(
        '.products-enter-glow',
        { scale: 0.6, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.0,
          ease: studioEase,
          clearProps: 'transform',
        },
        0
      )
        .fromTo(
          '.products-enter-hero',
          { y: 56, scale: 0.84, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: studioEase,
            clearProps: 'transform',
          },
          0.04
        )
        .fromTo(
          '.products-enter-title',
          { clipPath: 'inset(100% 0% 0% 0%)', y: 24, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: studioEase,
            clearProps: 'clipPath,transform',
          },
          0.14
        )
        .fromTo(
          '.products-enter-highlights li',
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.1,
            ease: studioEase,
            clearProps: 'transform',
          },
          0.18
        )
        .fromTo(
          '.products-enter-copy',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 16, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: studioEase,
            clearProps: 'clipPath,transform',
          },
          0.26
        )
        .fromTo(
          '.products-enter-cta',
          { y: 14, scale: 0.92, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: studioEase,
            clearProps: 'transform',
          },
          0.38
        )
        .fromTo(
          '.products-enter-controls',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: studioEase,
            clearProps: 'transform',
          },
          0.28
        )
        .fromTo(
          '.products-enter-thumb',
          { y: 24, scale: 0.86, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.52,
            stagger: 0.065,
            ease: studioEase,
            clearProps: 'transform',
          },
          0.34
        );
    }, stageEl);

    return () => ctx.revert();
  }, []);

  // Subtle compositor entrance whenever user switches product
  useEffect(() => {
    const container = stageInnerRef.current;
    if (!container || !hasSwitchedRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const wordEl = container.querySelector('.stage-backdrop-word');
    const heroEl = container.querySelector('.stage-hero-visual');
    const highlightsEl = container.querySelector('.stage-highlights-block');
    const copyEl = container.querySelector('.stage-copy-block');

    const ctx = gsap.context(() => {
      if (highlightsEl) {
        gsap.fromTo(
          highlightsEl,
          { x: -16, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }
        );
      }
      if (wordEl) {
        gsap.fromTo(
          wordEl,
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
        );
      }
      if (heroEl) {
        gsap.fromTo(
          heroEl,
          { y: 22, scale: 0.93, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.46,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }
      if (copyEl) {
        gsap.fromTo(
          copyEl,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'transform' }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [activeIndex]);

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectProduct(nextIndex);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectProduct(prevIndex);
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-stage-heading"
      className="relative w-full"
    >
      {/* Part A: Interactive Full-Viewport Product Spotlight */}
      <div
        id="products-stage"
        ref={stageRef}
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        aria-roledescription="Product showcase carousel"
        aria-label="Featured Indian export products"
        className="relative flex w-full flex-col justify-start overflow-hidden bg-[#0D131D] text-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 lg:min-h-[100svh] lg:justify-between"
      >
        {/* Crossfading Per-Product Studio Radial Backdrops (Compositor Opacity Only) */}
        {PRODUCTS_DATA.map((prod, idx) => (
          <div
            key={prod.id}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out"
            style={{
              background: prod.gradient,
              opacity: idx === activeIndex ? 1 : 0,
            }}
          />
        ))}

        {/* Soft Center Radial Studio Halo */}
        <div
          aria-hidden="true"
          className="products-enter-glow pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${activeProduct.glowColor} 0%, transparent 62%)`,
          }}
        />

        {/* Stage Content Wrapper */}
        <div
          ref={stageInnerRef}
          className="relative z-10 mx-auto flex w-full max-w-[92rem] flex-1 flex-col justify-start gap-6 px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-10 lg:justify-between lg:gap-0 lg:px-8 lg:pb-7 lg:pt-24 xl:px-[4.75rem] xl:pb-8"
        >
          {/* Left Highlights | Center Product Cutout | Right Bold Product Name */}
          <div className="grid grid-cols-1 items-center justify-items-center gap-4 py-2 md:grid-cols-2 md:gap-x-8 md:gap-y-6 lg:my-auto lg:h-[345px] lg:flex-none lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:py-4 xl:h-[385px] xl:gap-10">
            <ul
              aria-label={`${activeProduct.name} key highlights`}
              className="products-enter-highlights stage-highlights-block order-3 hidden justify-self-center space-y-2.5 md:order-2 md:block md:justify-self-end lg:order-1 lg:justify-self-center lg:space-y-3 lg:px-3 lg:pl-4"
            >
              {activeProduct.highlights.map((spec) => (
                <li
                  key={spec}
                  className="flex items-center gap-2.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/95 sm:gap-3 sm:text-[0.78rem] lg:whitespace-nowrap lg:text-[0.8rem]"
                >
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-4 shrink-0 bg-white/30 sm:w-5"
                  />
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-white/90"
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="products-enter-hero order-1 flex items-center justify-center md:col-span-2 lg:col-span-1 lg:order-2">
              <div className="stage-hero-visual pointer-events-none relative flex h-[200px] w-[240px] items-center justify-center sm:h-[245px] sm:w-[290px] lg:h-[305px] lg:w-[340px] xl:h-[350px] xl:w-[380px]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full opacity-80 blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 68%)',
                  }}
                />
                <img
                  key={activeProduct.id}
                  src={activeProduct.heroImg}
                  alt={activeProduct.heroAlt}
                  className="relative z-10 h-full w-full select-none object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.52)]"
                />
              </div>
            </div>

            <div className="products-enter-title order-2 flex w-full justify-center md:order-3 md:justify-start lg:justify-center lg:px-3">
              <h2
                id="products-stage-heading"
                className="stage-backdrop-word pointer-events-none select-none whitespace-pre-line text-center font-display uppercase leading-[0.88] tracking-[0.04em] text-white/95 md:text-left"
                style={{
                  fontSize:
                    activeProduct.id === 'produce'
                      ? 'clamp(2.5rem, 1.8rem + 3vw, 5.5rem)'
                      : 'clamp(3.3rem, 2.2rem + 4.4vw, 8rem)',
                  textShadow: '0 24px 60px rgba(0, 0, 0, 0.25)',
                }}
              >
                {activeProduct.backdropWord}
              </h2>
            </div>
          </div>

          {/* Bottom Split: Left Export Details & CTA | Right Product Switcher */}
          <div className="flex flex-col justify-between gap-6 lg:min-h-[12.25rem] lg:flex-row lg:items-end lg:gap-8 xl:min-h-[13rem]">
            {/* Left Copy Block */}
            <div className="products-enter-copy stage-copy-block mx-auto flex w-full max-w-[30rem] flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
              <p
                className="font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] opacity-90 lg:truncate"
                style={{ color: activeProduct.accentHex }}
              >
                {activeProduct.category} &bull; {activeProduct.headlineTag}
              </p>

              <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-white/85 sm:text-[0.95rem] md:min-h-[4.65rem]">
                {activeProduct.description}
              </p>

              <div className="products-enter-cta mt-4">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote?.(`Export Inquiry — ${activeProduct.name}`)
                  }
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#991B2B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-white shadow-lg transition-all duration-150 hover:scale-[1.03] hover:bg-[#7D1522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 sm:text-[0.8125rem]"
                >
                  <span>Request Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Product Counter + Navigation + Numbered Tile Strip */}
            <div className="flex w-full shrink-0 flex-col items-center gap-3.5 lg:mr-8 lg:w-auto lg:items-start xl:mr-12">
              {/* Row 1: Counter [01 / 06] + Subtle Circular Arrows */}
              <div className="products-enter-controls flex items-center gap-4">
                <div className="flex items-baseline font-sans leading-none tabular-nums">
                  <span className="inline-block min-w-[2.15ch] text-[1.75rem] font-bold tracking-[-0.02em] text-white sm:text-[2rem]">
                    0{activeIndex + 1}
                  </span>
                  <span className="ml-1.5 text-xs font-medium tracking-wider text-white/45 sm:text-sm">
                    / 0{PRODUCTS_DATA.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectProduct(prevIndex)}
                    aria-label={`Previous product (${PRODUCTS_DATA[prevIndex].name})`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/90 backdrop-blur-sm transition-all duration-150 hover:border-white/60 hover:bg-white hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => selectProduct(nextIndex)}
                    aria-label={`Next product (${PRODUCTS_DATA[nextIndex].name})`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/90 backdrop-blur-sm transition-all duration-150 hover:border-white/60 hover:bg-white hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Row 2: Numbered Product Square Thumbnails + Labels Underneath */}
              <div
                role="tablist"
                aria-label="Select export product"
                className="grid w-full grid-cols-3 gap-3 sm:flex sm:w-auto sm:items-start sm:gap-2.5 lg:gap-3"
              >
                {PRODUCTS_DATA.map((prod, idx) => {
                  const isActive = idx === activeIndex;
                  const shortLabel = prod.id === 'produce' ? 'Fruits & Veg' : prod.name;
                  return (
                    <button
                      key={prod.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => selectProduct(idx)}
                      className="products-enter-thumb group flex flex-col items-center text-center focus-visible:outline-none lg:items-start lg:text-left"
                    >
                      <span
                        className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[12px] p-1.5 transition-all duration-200 sm:h-[64px] sm:w-[64px] xl:h-[70px] xl:w-[70px] ${
                          isActive
                            ? 'ring-[1.5px] ring-[#F4F3EE] ring-offset-2 ring-offset-black/20 shadow-lg'
                            : 'border border-white/15 opacity-80 group-hover:border-white/45 group-hover:opacity-100'
                        } group-focus-visible:ring-2 group-focus-visible:ring-white`}
                        style={{ background: prod.gradient }}
                      >
                        <img
                          src={prod.heroImg}
                          alt=""
                          {...(isActive ? {} : { fetchpriority: 'low' })}
                          className="h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105"
                        />

                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/65 to-transparent"
                        />

                        <span className="pointer-events-none absolute bottom-1 left-1.5 font-sans text-[10px] font-semibold leading-none tracking-wider tabular-nums text-white/95">
                          0{idx + 1}
                        </span>
                      </span>

                      <span
                        className={`mt-1.5 w-full truncate text-[11px] font-medium leading-tight tracking-[0.01em] transition-colors duration-150 ${
                          isActive
                            ? 'text-white'
                            : 'text-white/55 group-hover:text-white/85'
                        }`}
                      >
                        {shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
