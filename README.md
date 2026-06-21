# 🦷 Al Saleh Smiles — Premium Dental Clinic Website

A production-ready React + Vite landing page for a luxury dental clinic in Saudi Arabia.

---

## 📁 Folder Structure

```
al-saleh-smiles/
├── public/
│   └── tooth.svg                  # Favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Sticky navbar, transparent→solid on scroll, mobile menu
│   │   ├── Hero.jsx               # Hero section with stats, floating cards, animated counters
│   │   ├── Services.jsx           # 6 service cards with staggered entrance animations
│   │   ├── WhyChooseUs.jsx        # Split layout with 6 feature items
│   │   ├── BeforeAfter.jsx        # Swiper slider with before/after comparison cards
│   │   ├── Doctors.jsx            # Doctor cards with hover effects
│   │   ├── Testimonials.jsx       # Swiper auto-play testimonial slider
│   │   ├── Appointment.jsx        # Booking form with success state animation
│   │   ├── Contact.jsx            # Map embed + contact info cards
│   │   └── Footer.jsx             # Full footer with links, socials, CTA band
│   ├── App.jsx                    # Root component
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Tailwind base + custom utilities
├── index.html                     # HTML shell with Google Fonts
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Navigate into the project
cd al-saleh-smiles

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎨 Design System

| Token         | Value     | Usage                            |
|---------------|-----------|----------------------------------|
| Primary       | `#0E7490` | CTAs, icons, accents             |
| Primary Dark  | `#164E63` | Dark backgrounds, hover states   |
| Accent        | `#F59E0B` | Stars, highlights, badges        |
| Background    | `#FFFFFF` | Page background                  |
| Text          | `#0F172A` | Body text                        |

**Fonts:**
- Display: `Playfair Display` (headings, hero)
- Body: `Inter` (all other text)

---

## 🧩 Components

| Component       | Key Features                                                         |
|-----------------|----------------------------------------------------------------------|
| `Navbar`        | Transparent → solid on scroll, hamburger with AnimatePresence        |
| `Hero`          | Animated counters, floating stat cards, parallax blobs               |
| `Services`      | 6 cards, staggered entrance, hover lift, icon scale                  |
| `WhyChooseUs`   | Split image/text, scroll-triggered reveal, icon hover animation      |
| `BeforeAfter`   | Swiper autoplay, split before/after images with divider              |
| `Doctors`       | Hover elevation, floating badge, rating stars                        |
| `Testimonials`  | Dark themed, Swiper autoplay, Google rating badge                    |
| `Appointment`   | Fully controlled form, loading state, success animation              |
| `Contact`       | Google Maps iframe, tappable contact cards                           |
| `Footer`        | CTA band, social icons, quick links, copyright                       |

---

## 🔧 Customization

### Replace placeholder images
All images use Unsplash URLs. Swap with real clinic photos:
```jsx
// Example in Doctors.jsx
img: '/images/dr-ahmed.jpg'  // Replace Unsplash URL
```

### Update Google Maps
In `Contact.jsx`, replace the iframe `src` with your real Google Maps embed URL:
```
Google Maps → Share → Embed a map → Copy HTML → paste src value
```

### Update contact info
Search for `+966501234567` and replace with your real phone number across all components.

### WhatsApp integration
Links use `https://wa.me/966501234567` format — update the number to your clinic's WhatsApp.

---

## 📦 Dependencies

| Package          | Version  | Purpose                        |
|------------------|----------|--------------------------------|
| `react`          | ^18.2    | UI framework                   |
| `framer-motion`  | ^11.0    | All animations                 |
| `swiper`         | ^11.0    | Before/After + Testimonials    |
| `react-icons`    | ^5.0     | All icons                      |
| `tailwindcss`    | ^3.4     | Utility-first styling          |
| `vite`           | ^5.1     | Build tool                     |

---

## ✅ Checklist Before Launch

- [ ] Replace all Unsplash images with real clinic photos
- [ ] Update Google Maps embed URL to real location
- [ ] Update phone numbers, email addresses
- [ ] Add real doctor photos and bios
- [ ] Connect appointment form to backend (EmailJS, Formspree, or custom API)
- [ ] Add Google Analytics / Meta Pixel
- [ ] Update SEO meta tags in `index.html`
- [ ] Add real favicon (`/public/tooth.svg`)
- [ ] Test on mobile (iOS Safari + Android Chrome)
- [ ] Verify all WhatsApp links work
- [ ] Add Arabic language support (RTL) if needed

---

## 🌍 Arabic (RTL) Support

To add Arabic RTL, install `tailwindcss-rtl` or use Tailwind's built-in RTL support:
```html
<!-- index.html -->
<html lang="ar" dir="rtl">
```
Then use `rtl:` variants in Tailwind classes as needed.

---

Built with ❤️ for Al Saleh Smiles Dental Clinic — Eastern Province, Saudi Arabia.
