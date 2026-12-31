# project-nature

Website konservasi alam **The Nature Guardians** yang dibangun menggunakan **Nuxt 4**, **Vue 3**, dan **Tailwind CSS v4**.

## Fitur Utama
- **7 Halaman Lengkap**:
  - `/` — Home (Hero parallax, 7-photo wave strip, animated impact stats, About us fokus *Forests / Ocean / Animal*, interactive Eco-Region switcher, Featured Projects, Donation Carousel, *What's New* bento, *Living Planet Gallery* dengan lightbox, Testimonials, Partners, *Stay Connected*)
  - `/about` — About us (Video modal, Mission & Vision, Core Values, Conservation Timeline 2018–2026, Meet Our Team, Gallery, Partners)
  - `/programs` — Programs (Filter kategori interaktif, 6 program dengan modal volunteer signup & tombol share, How Volunteering Works, Upcoming Field Events, Gallery, FAQ)
  - `/donate` — Donation (2×2 campaign grid, transparansi alokasi dana, *Impact Level Tiers*, Gallery, Testimonials, Partners, FAQ)
  - `/donate/[slug]` — Donation Detail (Video modal, Challenge & Our Work, fund allocation, interactive donation widget + live Recent Supporters feed, Other Active Campaigns)
  - `/blog` & `/blog/[slug]` — Blog (Search, category filter, Featured Post, Newsletter banner, Explore by Topic, 8-photo Field Gallery lightbox, full article reader)
  - `/contact` — Contact us (Contact form, Direct Channels, Regional Field Hubs, Gallery, FAQ, CTA banner)
- **Aset Alam & Animasi Interaktif**:
  - 48 foto alam lokal beresolusi tinggi di `public/images/`
  - Daun melayang (`FloatingLeaves`), siluet pakis & ranting (`BotanicalBranch`), partikel kunang-kunang (`FireflyMotes`), gelombang organik (`OrganicWave`)
  - Scroll-reveal (`v-reveal`), counter animasi (`AnimatedCounter`), scroll progress bar, lightbox keyboard navigation, transisi halaman mulus, dan semua scrollbar bawaan disembunyikan agar tampilan lebih bersih.

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Mode development
npm run dev

# Build produksi
npm run build

# Jalankan hasil build produksi
npm run preview
```
