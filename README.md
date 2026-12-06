# Grace Akinyi Ochieng — Portfolio

Personal portfolio website for **Grace Akinyi Ochieng** — Licensed Clinical Nutritionist (KNDI), AI Training Specialist / Data Trainer (Nutrition & Health), and Health & Wellness Content Creator.

## Project Structure

```text
grace-ochieng-portfolio/
├── index.html                 # Main portfolio page & printable CV modal
├── css/
│   └── styles.css             # Editorial design system, responsive layout, & print CSS
├── js/
│   └── main.js                # Role filters, skills tabs, workflow modals, CV print & inquiry composer
└── assets/
    ├── hero-editorial.jpg     # Custom editorial still-life visual
    └── science-ai-motif.jpg   # Botanical & scientific network banner illustration
```

## Features

- **Zero-build static site**: Opens directly in any modern browser or deploys cleanly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
- **Interactive Experience Filter**: Filter roles by *All Roles*, *AI & Data Training*, *Clinical & Consulting*, or *Content & SEO*.
- **Applied Practice & Workflow Showcases**: Modal walkthroughs detailing LLM clinical nutrition fact-checking, hospital & community nutritional assessments, SEO health article architecture, and private client consultation workflows.
- **Interactive Skills Explorer**: Switch across all five skill areas from Grace's CV alongside JKUAT Education and KNDI / ALX certifications.
- **Printable / Save-as-PDF CV**: Built-in **View CV** modal with a dedicated `@media print` stylesheet.
- **Inquiry Composer & Quick Copy**: One-click clipboard copy for email/phone and a client-side email draft composer.

## Customizing

- **Adding a personal headshot**: Replace `assets/hero-editorial.jpg` with your own photo (recommended 4:4.4 aspect ratio) or update the `<img src="assets/hero-editorial.jpg">` element in `index.html`.
- **Updating CV details**: Edit the corresponding sections in `index.html` and the `#printable-cv` block inside the CV modal.
