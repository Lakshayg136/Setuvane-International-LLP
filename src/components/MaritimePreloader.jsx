import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SESSION_KEY = 'setuvane_intro_seen';

function shouldBypassOnMount(forcePlay) {
  if (typeof window === 'undefined') return true;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion) return true;
  if (forcePlay) return false;

  const params = new URLSearchParams(window.location.search);
  if (params.get('intro') === '1') return false;

  try {
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function lockDocumentScroll() {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

function unlockDocumentScroll() {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

/**
 * Generates a continuous scalloped maritime wave SVG path with sharp crests
 * and concave quadratic Bézier troughs, matching stylized coastal illustrations.
 */
function buildScallopWavePath({
  width = 1800,
  period = 75,
  crestY = 20,
  troughY = 48,
  bottomY = 140,
  offsetX = 0,
}) {
  const startX = -period + (offsetX % period);
  let d = `M ${startX} ${crestY}`;
  for (let x = startX; x < width + period; x += period) {
    const midX = x + period / 2;
    const nextX = x + period;
    d += ` Q ${midX} ${troughY} ${nextX} ${crestY}`;
  }
  d += ` L ${width + period} ${bottomY} L ${startX} ${bottomY} Z`;
  return d;
}

const BACK_WAVE_PATH = buildScallopWavePath({
  width: 1800,
  period: 75,
  crestY: 16,
  troughY: 44,
  bottomY: 140,
  offsetX: 0,
});

const MID_WAVE_PATH = buildScallopWavePath({
  width: 1800,
  period: 75,
  crestY: 22,
  troughY: 52,
  bottomY: 140,
  offsetX: 37,
});

const FRONT_WAVE_PATH = buildScallopWavePath({
  width: 1800,
  period: 78,
  crestY: 20,
  troughY: 50,
  bottomY: 140,
  offsetX: 18,
});

const HULL_PORTHOLES = Array.from({ length: 17 }, (_, i) => 66 + i * 13);
const PROMENADE_WINDOWS = Array.from({ length: 14 }, (_, i) => 86 + i * 11);

export default function MaritimePreloader({ onComplete, forcePlay = false }) {
  const [visible, setVisible] = useState(() => !shouldBypassOnMount(forcePlay));
  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!visible && !completedRef.current) {
      completedRef.current = true;
      unlockDocumentScroll();
      onCompleteRef.current?.();
    }
  }, [visible]);

  useEffect(() => {
    if (forcePlay && !visible) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) {
        onCompleteRef.current?.();
        return;
      }
      completedRef.current = false;
      setVisible(true);
    }
  }, [forcePlay, visible]);

  const finishPreloader = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    unlockDocumentScroll();
    setVisible(false);
    onCompleteRef.current?.();
  }, []);

  const handleSkip = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.progress(1);
    } else {
      finishPreloader();
    }
  }, [finishPreloader]);

  useLayoutEffect(() => {
    if (!visible || !rootRef.current) return undefined;

    completedRef.current = false;
    lockDocumentScroll();

    const ctx = gsap.context(() => {
      // Continuous Ambient Loops (Started at t = 0.0s)
      gsap.fromTo(
        '.cloud-drift-slow',
        { xPercent: -2.5 },
        {
          xPercent: 2.5,
          duration: 9.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.fromTo(
        '.wave-back',
        { xPercent: -4 },
        {
          xPercent: 4,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.fromTo(
        '.wave-mid',
        { xPercent: 4.5 },
        {
          xPercent: -4.5,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.fromTo(
        '.wave-front',
        { xPercent: -5 },
        {
          xPercent: 5,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.to('.ship-bob', {
        y: -4.5,
        rotation: 1.1,
        transformOrigin: '50% 82%',
        duration: 1.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.beacon-glow', {
        scale: 1.18,
        opacity: 1,
        transformOrigin: 'center center',
        duration: 1.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.fromTo(
        '.beacon-arc',
        { scale: 0.88, opacity: 0.95 },
        {
          scale: 1.16,
          opacity: 0.2,
          transformOrigin: 'center center',
          duration: 1.35,
          repeat: -1,
          yoyo: true,
          stagger: 0.26,
          ease: 'sine.out',
        }
      );

      gsap.to('.bird-wing', {
        scaleY: 0.68,
        rotation: -6,
        transformOrigin: 'center center',
        duration: 0.72,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.12,
      });

      // Master Sequential Timeline (6.20s — unhurried cinematic pacing)
      const tl = gsap.timeline({
        onComplete: finishPreloader,
      });
      tlRef.current = tl;

      // 0.00s - 1.25s | Ocean Horizon Rise
      tl.fromTo(
        '.ocean-stage',
        { yPercent: 100 },
        { yPercent: 0, duration: 1.25, ease: 'power3.out' },
        0
      );

      // 0.20s - 1.45s | Coastal Mountains & Clouds Reveal
      tl.fromTo(
        '.mountain-stage',
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.25, ease: 'power2.out' },
        0.2
      );

      tl.fromTo(
        '.cloud-layer',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 1.3, ease: 'power2.out' },
        0.2
      );

      // 0.25s - 4.95s | Horizon Hairline Progress Sweep
      tl.fromTo(
        '.horizon-progress',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          duration: 4.7,
          ease: 'power1.inOut',
        },
        0.25
      );

      // 0.55s - 1.75s | Lighthouse & Rocky Outcrop Rise
      tl.fromTo(
        '.lighthouse-stage',
        { y: 42, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
        0.55
      );

      // 0.85s - 3.75s | Seabird Flocks Gliding Across Sky
      tl.fromTo(
        '.birds-right',
        { x: -34, y: 16, opacity: 0 },
        { x: 24, y: -12, opacity: 0.92, duration: 2.9, ease: 'power1.out' },
        0.85
      );

      tl.fromTo(
        '.birds-ship',
        { x: -20, y: 8, opacity: 0 },
        { x: 18, y: -8, opacity: 0.78, duration: 2.6, ease: 'power1.out' },
        1.25
      );

      // 0.95s - 4.15s | Maritime Vessel Sailing In Smoothly From Left
      tl.fromTo(
        '.cargo-vessel',
        { x: '-44vw', opacity: 0 },
        { x: '0vw', opacity: 1, duration: 3.2, ease: 'power2.out' },
        0.95
      );

      // 2.65s - 3.85s | Brand Identity Lockup Reveal
      tl.fromTo(
        '.brand-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.18,
          ease: 'power3.out',
        },
        2.65
      );

      // 5.15s - 6.20s | Theater Curtain Wipe & Hero Reveal
      tl.fromTo(
        rootRef.current,
        { yPercent: 0 },
        { yPercent: -100, duration: 1.05, ease: 'power4.inOut' },
        5.15
      );
    }, rootRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
      unlockDocumentScroll();
    };
  }, [visible, finishPreloader]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Setuvane International LLP maritime introduction"
      className="fixed inset-0 z-50 flex flex-col overflow-hidden overscroll-contain select-none"
      style={{
        background:
          'linear-gradient(180deg, #8FD8F8 0%, #BCE8FB 48%, #E5F6FE 100%)',
      }}
    >
      {/* Upper Sky & Coastal Horizon Stage (76vh — panoramic sky, mountains & clouds) */}
      <div className="relative z-10 h-[76vh] w-full overflow-hidden">
        {/* Realistic Multi-Layered Billowing Cumulus Clouds */}
        <div className="cloud-layer pointer-events-none absolute inset-x-0 bottom-0 h-[82%] opacity-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 440"
            preserveAspectRatio="xMidYMax slice"
            className="cloud-drift-slow h-full w-[112%] -translate-x-[6%]"
          >
            <defs>
              {/* Soft sunlit cloud crown fading seamlessly into horizon mist */}
              <linearGradient id="cloudBackGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#EDF9FE" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#C7EAFA" stopOpacity="0.14" />
              </linearGradient>
              <linearGradient id="cloudMidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                <stop offset="48%" stopColor="#F2FAFE" stopOpacity="0.74" />
                <stop offset="85%" stopColor="#D6F0FC" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#BEE5F8" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="cloudHighlightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
                <stop offset="70%" stopColor="#F4FBFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#D9F1FC" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Tier 1: Distant atmospheric cumulus veil spanning full horizon */}
            <path
              d="M -60,440 L -60,315 C -20,285 35,280 78,298 C 102,248 168,224 228,242 C 266,184 356,174 416,216 C 462,194 526,208 562,248 C 608,228 666,238 704,268 C 756,226 838,224 892,262 C 942,210 1020,188 1086,212 C 1118,136 1212,92 1304,116 C 1368,68 1455,96 1510,164 L 1510,440 Z"
              fill="url(#cloudBackGrad)"
            />

            {/* Tier 2: Sculpted billowing cumulus formations (left bank, center saddle, tall right anvil) */}
            <path
              d="M -60,440 L -60,348 C -24,328 18,328 46,342 C 62,292 114,264 166,274 C 194,224 268,206 326,232 C 378,214 438,236 468,278 C 504,268 548,284 574,316 C 618,282 686,274 740,302 C 788,268 858,272 904,312 C 944,284 998,282 1038,304 C 1054,234 1114,192 1180,202 C 1200,132 1272,88 1350,104 C 1388,58 1468,62 1510,122 L 1510,440 Z"
              fill="url(#cloudMidGrad)"
            />

            {/* Tier 3: Sunlit upper cloud puffs & soft contour wisps */}
            <path
              d="M 164,288 C 192,240 264,222 318,248 C 356,234 402,248 424,280 C 370,278 310,286 258,298 C 218,306 184,300 164,288 Z"
              fill="url(#cloudHighlightGrad)"
            />
            <path
              d="M 622,306 C 668,276 728,278 764,306 C 804,282 856,288 886,318 C 824,320 756,326 688,326 C 658,326 636,318 622,306 Z"
              fill="url(#cloudHighlightGrad)"
            />
            <path
              d="M 1072,226 C 1094,174 1152,144 1208,158 C 1236,104 1308,82 1372,108 C 1414,84 1468,104 1492,152 C 1446,162 1388,186 1326,216 C 1244,254 1144,256 1072,226 Z"
              fill="url(#cloudHighlightGrad)"
            />

            {/* Soft misty lower cloud bank hugging the mountain ridges */}
            <path
              d="M -60,440 L -60,368 C 25,344 120,348 205,364 C 295,332 405,336 490,366 C 585,340 695,346 785,368 C 885,336 995,342 1085,366 C 1185,320 1315,314 1425,352 C 1460,364 1488,370 1510,374 L 1510,440 Z"
              fill="#EDF8FE"
              fillOpacity="0.52"
            />
          </svg>
        </div>

        {/* Distant & Mid Coastal Mountain Silhouettes */}
        <div className="mountain-stage pointer-events-none absolute inset-x-0 bottom-0 h-[44%] opacity-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 240"
            preserveAspectRatio="xMidYMax slice"
            className="block h-full w-full"
          >
            {/* Distant pale misty ridge */}
            <path
              d="M0,185 L0,142 Q120,124 220,136 Q320,148 415,108 Q505,68 605,118 Q695,152 775,86 Q835,38 920,88 Q1035,148 1175,112 Q1295,84 1440,126 L1440,240 L0,240 Z"
              fill="#94B6CD"
              fillOpacity="0.68"
            />
            {/* Foreground coastal headland range */}
            <path
              d="M0,240 L0,158 Q95,144 175,152 Q265,160 355,126 Q425,98 510,132 Q615,172 720,118 Q800,76 885,122 Q980,170 1125,138 Q1260,110 1365,146 L1440,162 L1440,240 Z"
              fill="#7499B3"
            />
          </svg>
        </div>

        {/* Upper-Right Seabird Flock */}
        <svg
          aria-hidden="true"
          viewBox="0 0 210 100"
          className="birds-right pointer-events-none absolute right-[4%] top-[48%] z-20 h-[62px] w-[132px] opacity-0 sm:right-[9%] sm:top-[46%] md:h-[90px] md:w-[190px]"
        >
          {[
            { x: 118, y: 24, s: 1.0, rot: -6 },
            { x: 152, y: 46, s: 0.9, rot: 4 },
            { x: 184, y: 36, s: 0.72, rot: -10 },
            { x: 116, y: 52, s: 0.85, rot: 8 },
            { x: 96, y: 68, s: 0.78, rot: -4 },
            { x: 48, y: 56, s: 0.92, rot: 10 },
          ].map((b, idx) => (
            <g
              key={idx}
              transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.s})`}
            >
              <path
                className="bird-wing"
                d="M-13,4 Q-6,-7 0,0"
                stroke="#0F172A"
                strokeWidth="2.3"
                strokeLinecap="round"
                fill="none"
              />
              <path
                className="bird-wing"
                d="M0,0 Q6,-7 13,4"
                stroke="#0F172A"
                strokeWidth="2.3"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ))}
        </svg>

        {/* Distant Small Flock Above Ship */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 70"
          className="birds-ship pointer-events-none absolute left-[10%] top-[62%] z-20 h-[48px] w-[130px] opacity-0 sm:left-[16%] sm:top-[64%] md:h-[60px] md:w-[168px]"
        >
          {[
            { x: 24, y: 24, s: 0.42 },
            { x: 42, y: 18, s: 0.36 },
            { x: 58, y: 28, s: 0.44 },
            { x: 76, y: 20, s: 0.38 },
            { x: 94, y: 34, s: 0.48 },
            { x: 112, y: 22, s: 0.4 },
            { x: 132, y: 32, s: 0.42 },
            { x: 150, y: 25, s: 0.35 },
            { x: 64, y: 44, s: 0.36 },
            { x: 86, y: 48, s: 0.4 },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
              <path
                className="bird-wing"
                d="M-12,4 Q-6,-6 0,0"
                stroke="#1E293B"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                className="bird-wing"
                d="M0,0 Q6,-6 12,4"
                stroke="#1E293B"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ))}
        </svg>

        {/* Setuvane Brand Identity Lockup (Upper Open Sky — Matched to Landing Page Style) */}
        <div className="relative z-30 flex h-full flex-col items-center justify-start px-6 pt-[13vh] text-center sm:pt-[8vh]">
          <span
            className="brand-reveal mb-2.5 text-xs font-semibold uppercase tracking-[0.32em] opacity-0 md:text-sm"
            style={{ color: '#006B7D' }}
          >
            BRIDGING GLOBAL TRADE
          </span>
          <h1
            className="brand-reveal font-display font-bold uppercase leading-[0.86] tracking-[0.04em] text-[#0F172A] opacity-0"
            style={{
              fontSize: 'clamp(4.25rem, 2.8rem + 6vw, 7.75rem)',
              textShadow: '8px 8px 14px rgba(0, 0, 0, 0.45)',
            }}
          >
            SETUVANE
          </h1>
          <p
            className="brand-reveal mt-1.5 font-display font-bold uppercase leading-[0.92] tracking-[0.08em] text-[#1E3A5F] opacity-0"
            style={{
              fontSize: 'clamp(1.75rem, 1.15rem + 2.5vw, 3.25rem)',
            }}
          >
            INTERNATIONAL LLP
          </p>
        </div>
      </div>

      {/* Lower Ocean & Vessels Stage (Bottom 24vh — balanced coastal waterline) */}
      <div className="ocean-stage pointer-events-none absolute bottom-0 left-0 z-20 h-[24vh] w-full">
        {/* Back Scalloped Wave Layer (Coastal Cerulean-Blue) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1800 140"
          preserveAspectRatio="xMidYMin slice"
          className="wave-back absolute -top-[42px] -left-[12.5%] z-10 h-[110px] w-[125%] sm:-top-[48px] sm:h-[125px]"
        >
          <path d={BACK_WAVE_PATH} fill="#227499" />
        </svg>

        {/* Mid Scalloped Wave Layer (Deep Maritime Blue) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1800 140"
          preserveAspectRatio="xMidYMin slice"
          className="wave-mid absolute -top-[26px] -left-[12.5%] z-20 h-[110px] w-[125%] sm:-top-[30px] sm:h-[125px]"
        >
          <path d={MID_WAVE_PATH} fill="#125073" />
        </svg>

        {/* Classic Maritime Ocean Vessel (Sailing in between Mid & Front waves, z-[24]) */}
        <div className="cargo-vessel absolute bottom-[calc(100%-38px)] left-[1%] z-[24] w-[265px] opacity-0 sm:bottom-[calc(100%-48px)] sm:left-[7%] sm:w-[430px] md:bottom-[calc(100%-53px)] md:left-[8%] md:w-[520px] lg:bottom-[calc(100%-58px)] lg:w-[600px]">
          <div className="ship-bob relative w-full">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 155"
              className="block h-auto w-full overflow-visible"
            >
              {/* Fore & Aft Masts with Rigging Lines */}
              <g stroke="#293548" strokeLinecap="round">
                {/* Left / Aft Mast */}
                <line x1="78" y1="22" x2="78" y2="96" strokeWidth="2.4" />
                <line x1="68" y1="36" x2="88" y2="36" strokeWidth="1.6" />
                <line x1="78" y1="28" x2="40" y2="86" strokeWidth="1" strokeOpacity="0.7" />
                <line x1="78" y1="28" x2="115" y2="86" strokeWidth="1" strokeOpacity="0.7" />

                {/* Right / Fore Mast */}
                <line x1="322" y1="18" x2="322" y2="92" strokeWidth="2.4" />
                <line x1="312" y1="32" x2="332" y2="32" strokeWidth="1.6" />
                <line x1="322" y1="24" x2="280" y2="88" strokeWidth="1" strokeOpacity="0.7" />
                <line x1="322" y1="24" x2="366" y2="84" strokeWidth="1" strokeOpacity="0.7" />
              </g>

              {/* Masthead Golden Navigation Beacons */}
              <circle cx="78" cy="21" r="2" fill="#E5A93C" />
              <circle cx="322" cy="17" r="2" fill="#E5A93C" />

              {/* Twin Bold Coral-Vermilion Funnels with Dark Tops */}
              <g>
                {/* Aft Funnel */}
                <path d="M138,40 L166,40 L172,76 L133,76 Z" fill="#F05438" />
                <path d="M138,40 L166,40 L167.4,48 L136.8,48 Z" fill="#1E293B" />
                {/* Fore Funnel */}
                <path d="M196,38 L224,38 L230,76 L191,76 Z" fill="#F05438" />
                <path d="M196,38 L224,38 L225.4,46 L194.8,46 Z" fill="#1E293B" />
              </g>

              {/* Upper Bridge & Tiered Ivory Superstructure */}
              <g>
                {/* Bridge Wheelhouse */}
                <rect
                  x="248"
                  y="56"
                  width="46"
                  height="14"
                  rx="1"
                  fill="#FAF5E8"
                  stroke="#CBD5E1"
                  strokeWidth="0.6"
                />
                {/* Bridge Windows */}
                <g fill="#0F172A">
                  <rect x="254" y="59" width="5" height="3.5" rx="0.4" />
                  <rect x="262" y="59" width="5" height="3.5" rx="0.4" />
                  <rect x="270" y="59" width="5" height="3.5" rx="0.4" />
                  <rect x="278" y="59" width="5" height="3.5" rx="0.4" />
                  <rect x="286" y="59" width="4" height="3.5" rx="0.4" />
                </g>

                {/* Upper Deck Cabin */}
                <rect
                  x="110"
                  y="68"
                  width="192"
                  height="11"
                  rx="1"
                  fill="#F5EEDB"
                  stroke="#CBD5E1"
                  strokeWidth="0.6"
                />

                {/* Main Promenade Deck */}
                <rect
                  x="72"
                  y="78"
                  width="244"
                  height="14"
                  rx="1"
                  fill="#FAF5E8"
                  stroke="#CBD5E1"
                  strokeWidth="0.6"
                />
                {/* Promenade Windows */}
                <g fill="#0F172A">
                  {PROMENADE_WINDOWS.map((wx) => (
                    <rect key={wx} x={wx} y="82" width="6.5" height="5" rx="0.5" />
                  ))}
                  <rect x="246" y="82" width="6.5" height="5" rx="0.5" />
                  <rect x="257" y="82" width="6.5" height="5" rx="0.5" />
                  <rect x="268" y="82" width="6.5" height="5" rx="0.5" />
                  <rect x="279" y="82" width="6.5" height="5" rx="0.5" />
                  <rect x="290" y="82" width="6.5" height="5" rx="0.5" />
                </g>
              </g>

              {/* Cream Upper Hull Stripe */}
              <path
                d="M36,91 L378,86 L372,97 L40,99 Z"
                fill="#F5EEDB"
              />

              {/* Deep Maritime Navy Hull (with deeper keel so raised ride stays submerged in troughs) */}
              <path
                d="M40,98 L373,95 C382,95 385,98 378,107 C368,121 354,141 342,148 L52,148 C44,148 39,119 40,98 Z"
                fill="#112A46"
              />

              {/* Crimson Plimsoll Waterline Accent */}
              <path
                d="M41,115 L368,113 L363,118 L42,120 Z"
                fill="#DC2626"
              />

              {/* Illuminated Hull Portholes */}
              <g fill="#FEF3C7" fillOpacity="0.92">
                {HULL_PORTHOLES.map((px) => (
                  <circle key={px} cx={px} cy="105" r="1.8" />
                ))}
                {HULL_PORTHOLES.slice(0, 14).map((px) => (
                  <circle key={`b-${px}`} cx={px + 6} cy="111.5" r="1.4" />
                ))}
              </g>

              {/* Bow Anchor Emblem */}
              <g transform="translate(342, 102)" stroke="#7FA2B3" strokeWidth="1.5" fill="none">
                <line x1="0" y1="0" x2="0" y2="9" />
                <line x1="-3.5" y1="2.5" x2="3.5" y2="2.5" />
                <path d="M-4,6.5 Q0,11 4,6.5" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </div>

        {/* Coastal Lighthouse on Rocky Outcrop (Right Side, z-[25] standing tall above waves) */}
        <div className="lighthouse-stage absolute bottom-[calc(100%-22px)] right-[2%] z-[25] w-[124px] opacity-0 sm:bottom-[calc(100%-28px)] sm:right-[5%] sm:w-[190px] md:bottom-[calc(100%-32px)] md:right-[6%] md:w-[230px] lg:bottom-[calc(100%-34px)] lg:right-[7%] lg:w-[250px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="block h-auto w-full overflow-visible"
          >
            {/* Pulsing Golden Beacon Signal Arcs */}
            <g stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path className="beacon-arc" d="M68,36 Q61,44 68,52" />
              <path className="beacon-arc" d="M60,31 Q50,44 60,57" />
              <path className="beacon-arc" d="M112,36 Q119,44 112,52" />
              <path className="beacon-arc" d="M120,31 Q130,44 120,57" />
            </g>

            {/* Lighthouse Lantern Room & Glowing Core */}
            <circle
              className="beacon-glow"
              cx="90"
              cy="44"
              r="14"
              fill="#FDE047"
              fillOpacity="0.45"
            />
            <rect x="81" y="34" width="18" height="18" rx="1" fill="#FEF08A" />
            <circle cx="90" cy="43" r="6.5" fill="#FBBF24" />

            {/* Cupola Roof & Finial */}
            <path d="M78,35 Q90,20 102,35 Z" fill="#0F2438" />
            <line x1="90" y1="16" x2="90" y2="24" stroke="#0F2438" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="90" cy="15" r="2" fill="#0F2438" />

            {/* Gallery Balcony & Railing */}
            <rect x="74" y="51" width="32" height="5" rx="1" fill="#0F2438" />
            <line x1="77" y1="47" x2="103" y2="47" stroke="#0F2438" strokeWidth="1.6" />
            <line x1="78" y1="47" x2="78" y2="51" stroke="#0F2438" strokeWidth="1.4" />
            <line x1="90" y1="47" x2="90" y2="51" stroke="#0F2438" strokeWidth="1.4" />
            <line x1="102" y1="47" x2="102" y2="51" stroke="#0F2438" strokeWidth="1.4" />

            {/* Banded Tapered Tower (Dark Navy & Crisp Ivory) */}
            <path d="M77,56 L103,56 L105,74 L75,74 Z" fill="#0F2438" />
            <path d="M75,74 L105,74 L108,95 L72,95 Z" fill="#F8FAFC" />
            <path d="M72,95 L108,95 L111,115 L69,115 Z" fill="#0F2438" />
            <path d="M69,115 L111,115 L114,134 L66,134 Z" fill="#F8FAFC" />
            <rect x="64" y="134" width="52" height="10" rx="1" fill="#0F2438" />

            {/* Tower Door & Window */}
            <rect x="87" y="80" width="6" height="9" rx="1" fill="#0F2438" />
            <rect x="87" y="121" width="6" height="10" rx="3" fill="#0F2438" />

            {/* Faceted Coastal Rocky Outcrop */}
            <g>
              <path d="M18,164 L42,138 L76,142 L95,164 Z" fill="#64748B" />
              <path d="M84,164 L106,136 L142,140 L166,164 Z" fill="#64748B" />
              <path d="M32,166 L62,144 L96,146 L124,166 Z" fill="#475569" />
              <path d="M6,168 L28,150 L54,154 L70,168 Z" fill="#334155" />
              <path d="M114,168 L138,148 L168,154 L176,168 Z" fill="#334155" />
            </g>
          </svg>
        </div>

        {/* Front Scalloped Wave Layer (Deep Cobalt Ocean Navy, z-30 covers lower hull & rock base) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1800 140"
          preserveAspectRatio="xMidYMin slice"
          className="wave-front absolute -top-[12px] -left-[12.5%] z-30 h-[110px] w-[125%] sm:-top-[14px] sm:h-[125px]"
        >
          <path d={FRONT_WAVE_PATH} fill="#082E49" />
        </svg>

        {/* Solid Deep-Ocean Fill Seamless Below Front Wave */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 top-[46px] z-30"
          style={{ backgroundColor: '#082E49' }}
        />

        {/* Hairline Progress Indicator along Bottom Stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-[35] h-[3px] bg-white/10"
        >
          <div
            className="horizon-progress h-full w-full origin-left scale-x-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(229, 169, 60, 0.35) 0%, #E5A93C 75%, #FDE047 100%)',
            }}
          />
        </div>
      </div>

      {/* Interactive Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-6 right-6 z-[60] inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_6px_20px_rgba(8,46,73,0.32)] transition-all duration-200 hover:border-white/50 hover:bg-[#0B192C]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#082E49]"
        style={{
          border: '1px solid rgba(255, 255, 255, 0.28)',
          background: 'rgba(11, 25, 44, 0.78)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: '#F8FAFC',
        }}
      >
        <span>SKIP INTRO</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
