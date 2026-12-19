# Setuvane International LLP

Corporate export-import web application for **Setuvane International LLP**, built with **React**, **Vite**, **Tailwind CSS**, and **GSAP**.

## Project Structure

```text
setuvane website/
├── index.html                        # Document shell, favicons, and Google Fonts
├── package.json                      # Dependencies and npm scripts
├── postcss.config.js                 # PostCSS + Tailwind pipeline
├── tailwind.config.js                # Custom theme colors and font families
├── vite.config.js                    # Vite build configuration
├── public/images/
│   ├── about-containers.png          # Crane-hoisted shipping containers cutout
│   ├── about-plane.png               # Air-freight cargo aircraft cutout
│   ├── about-world-map.svg           # Translucent world map backdrop
│   ├── setuvane-logo-black.png       # S-bridge emblem (light backgrounds)
│   ├── setuvane-logo-white.png       # S-bridge emblem (dark backgrounds)
│   ├── vecteezy-cargo-ship.jpeg      # Hero ocean freighter backdrop
│   └── products/                     # Transparent studio cutouts for all 6 commodities
│       ├── hero-coal.png
│       ├── hero-foxnut.png
│       ├── hero-produce.png
│       ├── hero-textile.png
│       ├── hero-silk.png
│       └── hero-spices.png
└── src/
    ├── main.jsx                      # React entry point
    ├── index.css                     # Base styles & desktop responsive root font scale
    ├── App.jsx                       # Navigation, Hero section, adaptive logo, and contact dock
    └── components/
        ├── MaritimePreloader.jsx     # Animated maritime intro curtain (?intro=1 to replay)
        ├── AboutSection.jsx          # About Us narrative, crane swing/jiggle, and social strip
        └── ProductsSection.jsx       # Interactive showcase for Coal, Foxnut, Produce, Textile, Silk & Spices
```

## Development

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Produce optimized bundle in dist/
npm run preview  # Preview production build
```
