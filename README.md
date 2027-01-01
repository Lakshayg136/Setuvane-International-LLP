# Setuvane International LLP

Corporate export-import web application for **Setuvane International LLP**, built with **React**, **Vite**, **Tailwind CSS**, and **GSAP**.

## Project Structure

```text
setuvane website/
├── index.html                        # Document shell, favicons, and Google Fonts
├── package.json                      # Dependencies and npm scripts
├── postcss.config.js                 # PostCSS + Tailwind pipeline
├── tailwind.config.js                # Custom font families
├── vite.config.js                    # Vite build configuration
├── public/images/
│   ├── about-containers.png          # Crane-hoisted shipping containers cutout
│   ├── about-plane.png               # Air-freight cargo aircraft cutout
│   ├── about-world-map.svg           # Translucent world map backdrop
│   ├── cert-hex-inspectors.jpg       # Inspection warehouse photograph
│   ├── cert-hex-warehouse.jpg        # Certified storage facility photograph
│   ├── cert-ship-bg.jpg              # Certificates section freight backdrop
│   ├── ionic-column.png              # Classical pillar visual for Services
│   ├── leaders-duo.jpg               # Leadership founders portrait
│   ├── setuvane-logo-black.png       # S-bridge emblem (light backgrounds)
│   ├── setuvane-logo-white.png       # S-bridge emblem (dark backgrounds)
│   ├── vecteezy-cargo-ship.jpeg      # Hero ocean freighter backdrop
│   ├── certs/                        # 12 Indian trade & statutory accreditation logos
│   └── products/                     # Transparent studio cutouts for all 6 commodities
└── src/
    ├── main.jsx                      # React entry point
    ├── index.css                     # Base styles, dialog modal rules, and font scaling
    ├── App.jsx                       # Navigation, Hero section, adaptive logo, and contact dock
    ├── data/
    │   └── countryCodes.js           # International dialing codes for enquiry modal
    └── components/
        ├── MaritimePreloader.jsx     # Animated maritime intro curtain
        ├── AboutSection.jsx          # About Us narrative, crane animation, and social strip
        ├── ProductsSection.jsx       # Interactive showcase for Coal, Foxnut, Produce, Textile, Silk & Spices
        ├── CertificatesSection.jsx   # Regulatory marquee and credential showcase
        ├── WhatWeDoSection.jsx       # Services pillars section
        ├── LeadershipFooterSection.jsx # Founders message, contact card, and corporate footer
        └── ContactModal.jsx          # Native frosted-glass enquiry & quote modal
```

## Development

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Produce optimized bundle in dist/
npm run preview  # Preview production build
```
