import { useEffect, useRef } from 'react';

export default function ProductsSection() {
  const videoRef = useRef(null);
  const bannerRef = useRef(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    const bannerEl = bannerRef.current;
    if (!videoEl || !bannerEl) return undefined;

    const ensurePlay = () => {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    };

    ensurePlay();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          ensurePlay();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(bannerEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      aria-label="Products"
      className="relative w-full bg-[#023052]"
    >
      {/* Subtle GPU-friendly sharpen kernel for crisp vessel & container edges */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id="ship-video-crisp">
            <feConvolveMatrix
              order="3"
              kernelMatrix="0 -0.22 0 -0.22 1.88 -0.22 0 -0.22 0"
              preserveAlpha="true"
            />
          </filter>
        </defs>
      </svg>

      {/* Continuous GIF-Style Ocean Cargo Vessel Video Banner */}
      <div
        id="products-video-banner"
        ref={bannerRef}
        aria-label="Container vessel sailing across open ocean"
        className="relative -mt-px flex w-full items-center justify-center overflow-hidden bg-[#023052]"
      >
        <div className="relative aspect-[1440/430] w-full min-w-[780px] shrink-0 overflow-hidden md:min-w-full">
          <video
            ref={videoRef}
            src="/videos/products-ship-loop.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback"
            tabIndex={-1}
            aria-hidden="true"
            onContextMenu={(e) => e.preventDefault()}
            onPause={(e) => {
              e.currentTarget.play().catch(() => {});
            }}
            className="pointer-events-none absolute left-0 w-full max-w-none select-none will-change-transform"
            style={{
              height: '209.302%',
              top: '-24.186%',
              filter:
                'url(#ship-video-crisp) contrast(1.08) saturate(1.16) brightness(0.95)',
            }}
          />
        </div>

        {/* Subtle Maritime Edge Vignette for Depth & Focus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 42% 50%, transparent 48%, rgba(4, 20, 38, 0.34) 100%)',
          }}
        />

        {/* Seamless Top Ocean Feather Matching Wave Bridge + Bottom Soft Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14"
          style={{
            background:
              'linear-gradient(90deg, #032F52 0%, #023052 50%, #022B4A 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.38) 48%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.38) 48%, rgba(0,0,0,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/20 to-transparent"
        />
      </div>
    </section>
  );
}
