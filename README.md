# 🎂 Sweet Layers — Artisan Cake Studio Landing Page

A modern, high-converting cake-selling business landing page built with **React (Vite)**, **Tailwind CSS v3**, and **Framer Motion**.

---

## ✨ Features

- **Sticky Navbar** — Logo, navigation links, and CTA button. Glassmorphism effect on scroll.
- **Hero Section** — Animated headline, tagline, dual CTA buttons (Order Now / Customize Cake), floating cake emojis, and key stats.
- **Featured Cakes** — Filterable product cards with category tabs, heart/like toggle, and add-to-cart animation.
- **Why Choose Us** — 6 feature cards with icons, descriptions, and a conversion banner.
- **Custom Orders** — Step-by-step customization guide with live cake builder preview card.
- **Gallery / Portfolio** — 8-item grid with hover reveal animations.
- **Testimonials** — Auto-advancing carousel with manual navigation and trust badges.
- **Special Offers Banner** — Copyable promo codes with animated backgrounds.
- **CTA Section** — Full-width call-to-action with trust indicators.
- **Footer** — Contact details, social links, 3-column nav, newsletter subscription.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI Framework |
| Vite | 5 | Build Tool |
| Tailwind CSS | 3 | Utility-first Styling |
| Framer Motion | Latest | Animations |
| Lucide React | Latest | Icons |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# 1. Clone or unzip the project
cd sweetlayers

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output: /dist folder
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
sweetlayers/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky nav with mobile menu
│   │   ├── Hero.jsx            # Hero section with animations
│   │   ├── FeaturedCakes.jsx   # Product grid with filter tabs
│   │   ├── WhyChooseUs.jsx     # Feature cards section
│   │   ├── CustomOrders.jsx    # Customization flow + preview
│   │   ├── Gallery.jsx         # Portfolio grid with hover effects
│   │   ├── Testimonials.jsx    # Auto-carousel testimonials
│   │   ├── OffersBanner.jsx    # Promo code section
│   │   ├── CTASection.jsx      # Final conversion section
│   │   └── Footer.jsx          # Full footer
│   ├── data/
│   │   └── cakeData.js         # Static demo data
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind + custom styles
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── .gitignore
└── README.md
```

---

## 🎨 Design System

### Color Palette
- **Primary**: Rose (`#f43f5e`) — CTAs, accents
- **Secondary**: Blush Pink (`#e04d8a`) — Gradients
- **Tertiary**: Lavender (`#9363ff`) — Highlights
- **Neutral**: Cream / Stone — Backgrounds, text
- **Success**: Emerald — Confirmation states

### Typography
- **Display**: Playfair Display (headings)
- **Body**: DM Sans (paragraphs, UI)
- **Accent**: Dancing Script (decorative quotes)

### Animation Principles
- Entrance: `initial → whileInView` with `viewport={{ once: true }}`
- Stagger: `delay: index * 0.1`
- Hover: `whileHover={{ scale: 1.05, y: -2 }}`
- Page load: Staggered `y: -80 → 0` from top

---

## 📱 Responsive Breakpoints

| Breakpoint | Size | Layout |
|---|---|---|
| Mobile | < 640px | 1-column, hamburger menu |
| Tablet | 640–1024px | 2-column grids |
| Desktop | > 1024px | 3-column grids, full navbar |

---

## 🔧 Customization Guide

### Changing Demo Data
Edit `src/data/cakeData.js` to update:
- `cakes` array — product cards
- `features` array — why choose us section
- `testimonials` array — review carousel
- `galleryItems` array — portfolio grid
- `offers` array — promo codes

### Changing Colors
Edit `tailwind.config.js` under `theme.extend.colors`

### Adding Real Images
Replace emoji `text-8xl` elements with `<img>` tags:
```jsx
<img src="/cakes/rose-velvet.jpg" alt="Rose Velvet Cake" className="w-full h-full object-cover" />
```

### Connecting a Backend
Replace static arrays in `cakeData.js` with API calls:
```js
const cakes = await fetch('/api/cakes').then(r => r.json());
```

---

## 📄 License

This project is for educational and commercial portfolio use.
Built with ❤️ for Sweet Layers, Patna.
