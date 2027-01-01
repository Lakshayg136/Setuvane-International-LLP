# Setuvane International LLP

Official corporate web application for **Setuvane International LLP** — *Value That Travels • Trust That Lasts*.

Built with **React**, **Vite**, **Tailwind CSS**, and **GSAP**.

---

## Overview

A modern single-page international trade website showcasing Setuvane International LLP's export-import portfolio, statutory compliance credentials, core trade capabilities, leadership message, and direct quote/enquiry workflow.

### Key Sections & Features
- **Maritime Intro Preloader (`MaritimePreloader.jsx`):** Animated coastal cargo vessel and lighthouse curtain sequence on page load (respects `prefers-reduced-motion`).
- **Hero & Navigation (`App.jsx`):** Floating capsule navigation with GSAP active-tab indicator, adaptive light/dark S-bridge emblem, and floating contact dock.
- **About Us (`AboutSection.jsx`):** Animated shipping container and cargo aircraft presentation highlighting global sourcing and supply-chain operations.
- **Interactive Products Showcase (`ProductsSection.jsx`):** Interactive commodity showcase with dynamic color palettes for Industrial Thermal Coal, GI-Origin Foxnuts (Makhana), Fresh Fruits & Vegetables, Cotton Textiles, Silk & Luxury Weaves, and Single-Origin Spices.
- **Compliance & Credentials (`CertificatesSection.jsx`):** Continuous marquee of 12 Indian regulatory and trade accreditation badges alongside warehouse and inspection visuals.
- **Services (`WhatWeDoSection.jsx`):** Four strategic pillars (*Trade Brokerage & Logistics*, *Processing, Grading & Private Label*, *Global Import & Export*, and *Wholesale, Retail & E-Commerce*).
- **Leadership & Footer (`LeadershipFooterSection.jsx`):** Founders' message (*Lakshay Gupta* & *Devesh Agrawal*), hover-reveal founder email contacts, Export Portfolio deep links, Global Trade Desk contacts, and corporate footer.
- **Enquiry Modal (`ContactModal.jsx`):** Native frosted-glass `<dialog>` popup with searchable international calling codes, prefilled enquiry subjects, and direct `mailto:` compose integration.

---

## Tech Stack

- **Framework:** React `^18.3.1` + Vite `^6.0.11`
- **Styling:** Tailwind CSS `^3.4.17` + PostCSS + Autoprefixer
- **Animations:** GSAP `^3.12.7` (`ScrollTrigger`, `CustomEase`)
- **Icons:** Lucide React `^0.475.0`

---

## Project Structure

```text
setuvane website/
├── index.html                        # Document shell, favicons, and Google Fonts
├── package.json                      # Dependencies and npm scripts
├── postcss.config.js                 # PostCSS + Tailwind pipeline
├── tailwind.config.js                # Custom font families (Plus Jakarta Sans, Bebas Neue)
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
│   └── products/                     # Studio cutouts for all 6 product categories
└── src/
    ├── main.jsx                      # React entry point
    ├── index.css                     # Base styles, dialog modal rules, and font scaling
    ├── App.jsx                       # Navigation, Hero section, adaptive logo, and contact dock
    ├── data/
    │   └── countryCodes.js           # International dialing codes for enquiry modal
    └── components/
        ├── MaritimePreloader.jsx     # Animated maritime intro curtain
        ├── AboutSection.jsx          # About Us narrative, crane animation, and social strip
        ├── ProductsSection.jsx       # Interactive showcase for 6 product categories
        ├── CertificatesSection.jsx   # Regulatory marquee and credential showcase
        ├── WhatWeDoSection.jsx       # Services pillars section
        ├── LeadershipFooterSection.jsx # Founders message, contact card, and corporate footer
        └── ContactModal.jsx          # Native frosted-glass enquiry & quote modal
```

---

## Development

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Produce optimized bundle in dist/
npm run preview  # Preview production build
```

---

## Corporate Contact

- **Trade Desk:** `info@setuvane.com` | `founders@setuvane.com`
- **Address:** Patel Nagar, Mugalsarai, Chandauli, Uttar Pradesh, India
