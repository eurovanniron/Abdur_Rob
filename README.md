# Abdur Rob — MEP & Interior Services

A modern, responsive, trilingual (English / Arabic RTL / Bangla) static business website for **Abdur Rob Miah**, an experienced MEP & Interior Services provider based in Al Madaya, Jazan, Saudi Arabia.

---

## Features

- Luxury dark warm-espresso & gold accent design system
- Trilingual support: **English**, **Arabic (RTL with Cairo typography)**, and **Bangla (Hind Siliguri typography)**
- Full-screen hero section with subtle Ken Burns motion & quick load sequence
- Sticky navigation, top scroll progress indicator, active section spy, and accessible fullscreen mobile menu
- Animated statistics & 6-step process timeline
- Balanced service cards that pre-fill the Quote Request form when clicked
- Filterable portfolio projects with full-screen swipeable detail modal and "Request Similar Project" flow
- Filterable masonry gallery with trilingual captions, source badges, and keyboard/swipe lightbox
- Responsive Before / After comparison slider (`clip-path` + Pointer Events + keyboard accessible on every screen size)
- Trilingual RTL-aware client testimonials slider
- Accessible FAQ accordion with auto-recalculating height across languages
- Quote request form with validation, **WhatsApp**, **Email**, and **Copy Details** actions
- One-click copy chips for phone & email, floating WhatsApp CTA, Back-to-Top button, and mobile quick-action bar
- Open Graph / Twitter social metadata and `HomeAndConstructionBusiness` JSON-LD structured data

---

## Technologies

Pure static web stack — no build step, backend, or framework required:

- HTML5
- CSS3
- Vanilla JavaScript

---

## Project Structure

```text
Abdur_Rob/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── i18n.js          # Central business config (ARM_CONFIG) + EN/AR/BN engine
│   ├── app.js           # Loader, scroll progress, reveal, counters, FAQ, Before/After, toast
│   ├── navigation.js    # Sticky navbar, mobile menu, scroll spy
│   ├── projects.js      # Portfolio projects, filters, detail modal
│   ├── gallery.js       # Gallery items, filters, lightbox viewer
│   ├── testimonials.js  # Trilingual RTL-aware testimonials slider
│   └── forms.js         # Quote validation, WhatsApp/Email/Copy builders
├── assets/
│   ├── icons/
│   └── images/
└── README.md
```

---

## Business Information

- **Name:** Abdur Rob Miah
- **Brand:** Abdur Rob — MEP & Interior Services
- **Experience:** 35+ Years
- **Completed Projects:** 500+
- **Location:** Al Madaya, Jazan, Saudi Arabia
- **Phone / WhatsApp:** `+966 53 888 0914`
- **Email:** `abdurrob360o@gmail.com`

> Update contact details in `window.ARM_CONFIG` inside `js/i18n.js` and the matching `tel:` / `wa.me` / `mailto:` links in `index.html`.

---

## Updating Content

- **Translations & Contact Config:** `js/i18n.js`
- **Projects:** `PROJECTS` array in `js/projects.js`
- **Gallery:** `GALLERY_DATA` array in `js/gallery.js`
- **Reviews:** `TESTIMONIALS` array in `js/testimonials.js` (replace demo reviews with verified testimonials before publishing)
- **Quote Form Behavior:** `js/forms.js`

---

## Running Locally

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

---

## License

Created for Abdur Rob Miah. All business content, project photographs, personal photographs, certificates, and testimonials belong to their respective owners.
