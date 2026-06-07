# ☕ Mene Ngopi — Next.js 15 Landing Page

Premium coffee shop landing page untuk **Mene Ngopi**, Cirebon.  
Dibangun dengan **Next.js 15 App Router**, **React 19**, **TypeScript**, **Tailwind CSS**, dan **Framer Motion**.

---

## 🚀 Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## 📁 Struktur Folder

```
mene-ngopi/
├── app/
│   ├── globals.css          # CSS global, animasi, reveal
│   ├── layout.tsx           # Root layout + metadata + schema
│   └── page.tsx             # Halaman utama (compose semua section)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar + hamburger + dark mode
│   │   ├── Footer.tsx       # Footer dengan quick links
│   │   └── FloatingButtons.tsx  # FAB WhatsApp, Maps, Back-to-top
│   │
│   └── sections/
│       ├── HeroSection.tsx       # Hero + floating cards + scroll indicator
│       ├── AboutSection.tsx      # Cerita + counter animation
│       ├── MenuSection.tsx       # Menu tabs + cards + pesan WA
│       ├── FeaturesSection.tsx   # 4 keunggulan cards
│       ├── GallerySection.tsx    # Masonry gallery + lightbox
│       ├── TestimoniSection.tsx  # Carousel auto-slide
│       ├── CtaSection.tsx        # Dark CTA + WhatsApp button
│       ├── LokasiSection.tsx     # Google Maps embed + info card
│       └── KontakSection.tsx     # WhatsApp, Instagram, Facebook
│
├── lib/
│   └── data.ts              # Semua data: menu, gallery, testimoni, dll
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎨 Fitur

- ✅ Next.js 15 App Router + TypeScript strict
- ✅ Tailwind CSS v3 + dark mode (`class` strategy)
- ✅ Framer Motion animasi masuk/keluar
- ✅ Scroll reveal (IntersectionObserver)
- ✅ Counter animation (1000+, 4.8/5, dst)
- ✅ Menu filter tabs (Coffee, Non Coffee, Food, Dessert)
- ✅ Masonry gallery + lightbox
- ✅ Testimonial carousel auto-slide
- ✅ Sticky navbar + glassmorphism + hamburger mobile
- ✅ Dark mode toggle + localStorage persist
- ✅ Floating WhatsApp + Maps + Back-to-Top
- ✅ Google Maps embed
- ✅ SEO: Open Graph, Twitter Card, Schema.org JSON-LD
- ✅ Mobile first responsive
- ✅ next/font (Playfair Display + DM Sans)

---

## 📞 Kontak Bisnis

| Info | Detail |
|------|--------|
| Nama | Mene Ngopi |
| Alamat | Jl. Pangeran Walangsungsang No.25, Ciledug, Cirebon |
| WhatsApp | 0895-3644-8004 |
| Jam Buka | 10.30 – 23.00 WIB |
| Instagram | @menengopi |

---

## 🛠️ Tech Stack

| Library | Versi |
|---------|-------|
| Next.js | ^15.0.0 |
| React | ^19.0.0 |
| TypeScript | ^5.5.0 |
| Tailwind CSS | ^3.4.0 |
| Framer Motion | ^11.0.0 |
| Lucide React | ^0.400.0 |

---

© 2026 Mene Ngopi. All Rights Reserved.
