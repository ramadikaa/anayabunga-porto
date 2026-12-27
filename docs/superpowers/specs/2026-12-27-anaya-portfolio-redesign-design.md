# Design Doc: Redesign Tema & Migrasi Profil Portofolio Anaya Bunga Kirana

**Tanggal:** 2026-12-27  
**Pendekatan:** Pendekatan A — Global Design Tokens + Migrasi Profil Penuh  
**Status:** Disetujui — Siap Implementasi

---

## 1. Tujuan & Alasan
Mengubah website portofolio Vue 3 + Tailwind CSS 3 eksisting menjadi portofolio pribadi **Anaya Bunga Kirana** (*Communication | Marketing | Creative*) dengan identitas visual baru yang elegan, feminin, dan bersih sesuai referensi PDF Portfolio (11 halaman) dan CV (2 halaman) yang dilampirkan. Responsivitas mobile dari template lama (navbar hamburger dropdown, grid responsif, modal detail proyek, back-to-top) dipertahankan.

## 2. Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Menerapkan sistem warna dan tipografi global secara terpusat (tanpa hardcoded warna dark/biru yang tercecer).
  - Mengganti seluruh teks, identitas, metadata SEO, riwayat pendidikan, pengalaman, layanan, proyek, keahlian, goals, dan kontak ke data **Anaya Bunga Kirana**.
  - Mengalihkan halaman `/certificate` yang tidak relevan menjadi halaman **Services & Goals** (`/services`, dengan redirect dari `/certificate`).
  - Menghapus sisa kode mati EmailJS & reCAPTCHA milik profil sebelumnya dari `ContactView.vue` dan `public/index.html`.
  - Mempertahankan animasi halus (`prefers-reduced-motion`) dan kenyamanan tampilan di mobile, tablet, serta desktop.
- **Non-Goals:**
  - Mengubah stack/framework (tetap Vue 3, Vue Router 4, Tailwind CSS 3, Vue CLI).
  - Menambah backend, database, atau form kontak berbasis pihak ketiga (EmailJS/reCAPTCHA).
  - Meng-uninstall dependency di `package.json` agar tidak menambah risiko kompatibilitas build.
- **Anti-Goals:**
  - Meninggalkan sisa warna gelap (`#121212`, `#1e1e1f`, `#add8e6`, kelas `blue-*`) atau nama/link/kredensial pemilik lama di UI, metadata, maupun komentar aktif.
  - Kontras warna rendah antara teks dan background (semua pasangan teks utama harus nyaman dibaca, minimal AA).
  - Menampilkan foto milik profil lama atau mengunduh file HTML korup sebagai `.pdf`.

## 3. Batasan, Keputusan & Bahasa
- **Periode Unilever (dikonfirmasi user):** **Sales Brand Ambassador (SBA) Reguler** di PT Sanjaya Tama Lestari (Unilever) memakai **`Juni 2022 – Jan 2026`**.
- **Perbaikan typo CV (keputusan builder):** Peran di proyek **Short Movie Production** ditulis sebagai **`Set & Property Production`** (sesuai deskripsi tata visual set & properti di kedua PDF), bukan `Moderator`.
- **Bahasa konten (keputusan builder):** Mengikuti gaya asli PDF Portfolio Anaya — `<html lang="id">`, **Bahasa Indonesia** untuk seluruh narasi/deskripsi, tanggal resmi (mis. `Juni 2022 – Jan 2026`, `Jan 2024 – Sekarang`, `5 Mei 2026 – 18 Mei 2026`), dan metadata SEO; heading/label navigasi pendek memakai istilah Inggris yang juga dipakai Anaya (`Home`, `About Me`, `Personal Profile`, `Education Journey`, `My Services`, `Selected Projects`, `My Goals`, `Let's Connect`).
- **Aset gambar & tombol CV (keputusan builder):**
  - Foto asli Anaya dan file CV belum tersedia sebagai file terpisah di `public/`. Seluruh slot visual memakai placeholder estetik bertema cream/soft-pink (monogram/ikon Font Awesome) tanpa mereferensikan foto pemilik lama.
  - `ResumeButton.vue` diberi prop/flag `cvReady` (default `false` sampai file `public/CV_Anaya_Bunga_Kirana.pdf` ditambahkan). Saat `false`, tombol tampil rapi sebagai state nonaktif/info (`CV Segera Tersedia`) sehingga tidak mengunduh `index.html` sebagai `.pdf` rusak akibat history-mode fallback.
- **Link eksternal:**
  - Email: `anayabunga.abk@gmail.com`
  - WhatsApp / Phone: `+62895703173890` (`0895703173890`)
  - Instagram: `https://instagram.com/anayabungaa` (`@anayabungaa`)
  - LinkedIn: `https://www.linkedin.com/in/anaya-bunga-b7615a2a3/`
  - Proyek (`Sweet Repeats`, `Content Creation`, dll.) tidak memiliki URL eksternal di PDF sehingga kartu proyek membuka modal detail tanpa tombol repo/demo palsu.
- **Pembersihan aset lama (dikonfirmasi user):** Hapus `public/CV M.RAMADIKA.pdf` dan seluruh isi `public/img/*` agar tidak ikut ter-copy ke `dist/`. User akan menambahkan foto dan CV Anaya nanti.
- **Arahan visual tambahan (dikonfirmasi user):** Tampilan dibuat **lucu, kewanita-wanitaan, dan kaya animasi** (floating sparkles/petals halus, organic blob/arch frame, gentle bobbing, scalloped/rounded pill accents, staggered scroll/entrance reveals, playful hover tilts/lifts, marquee pita teks lembut, shimmer buttons, heart/sparkle accents — tetap menghormati `prefers-reduced-motion: reduce` serta palet `#FAF6F0`, `#F4C8CE`, `#2D2D2D`, `#A63A50`).

## 4. Pendekatan yang Dipertimbangkan
1. **Pendekatan A — Global Design Tokens + Migrasi Profil Penuh (Dipilih):**  
   Memusatkan token warna & tipografi di `src/assets/tailwind.css` dan `tailwind.config.js`, memigrasikan seluruh konten ke profil Anaya, dan mengubah `/certificate` menjadi `/services` (Services, Creative Capabilities, Additional Skills, & Goals).
2. **Pendekatan B — Ganti Tema Global Saja Dulu:**  
   Hanya mengubah warna dan font tanpa mengganti konten pemilik lama. Ditolak karena tidak langsung menghasilkan portofolio Anaya yang siap pakai.
3. **Pendekatan C — Theme Tokens + Migrasi Konten + Pertahankan Tab Certificate:**  
   Menyisakan halaman Certificate kosong. Ditolak karena PDF Anaya tidak memiliki data sertifikat.

## 5. Design System Global
### Palet Warna (CSS Variables + Tailwind `theme.extend.colors`)
| Token | Nilai Hex | Penggunaan |
|---|---|---|
| `cream` (`--color-cream`) | `#FAF6F0` | Background utama halaman |
| `blush` (`--color-blush`) | `#F4C8CE` | Background aksen soft pink, highlight band, frame placeholder, chip lembut |
| `blush-soft` (`--color-blush-soft`) | `#F9E4E7` | Hover lembut & surface sekunder kartu |
| `charcoal` (`--color-charcoal`) | `#2D2D2D` | Teks utama body & label penting |
| `charcoal-muted` (`--color-charcoal-muted`) | `#5C4B4E` | Teks sekunder, caption, metadata tanggal |
| `maroon` (`--color-maroon`) | `#A63A50` | Heading utama, aksen aktif, tombol primer, ikon, timeline dot |
| `maroon-dark` (`--color-maroon-dark`) | `#872D40` | Hover state tombol/link maroon |
| `border-rose` (`--color-border-rose`) | `#E6CED2` | Garis pemisah & border kartu halus |
| `surface` (`--color-surface`) | `#FFFFFF` | Surface kartu terangkat agar kontras lembut di atas `#FAF6F0` |

### Tipografi (Google Fonts di `public/index.html` + `tailwind.config.js`)
- **Heading / Display (`font-serif` / `font-display`):** `Playfair Display` (400, 500, 600, 700, italic).
- **Body / UI (`font-sans`):** `Plus Jakarta Sans` (300, 400, 500, 600, 700).

## 6. Spesifikasi Lengkap Halaman & Data Sumber

### `public/index.html`, `tailwind.config.js`, `src/assets/tailwind.css`, `src/router/index.js`, `src/App.vue`
- `<html lang="id">`, title `Anaya Bunga Kirana — Portofolio`, `theme-color="#FAF6F0"`, Google Fonts (`Playfair Display` + `Plus Jakarta Sans`), hapus `<script>` reCAPTCHA dan meta image `/img/profile.png`.
- Semantic CSS variables + Tailwind colors & fontFamily + custom scrollbar maroon/blush.
- Router: `/` (`Home`), `/about` (`About`), `/portfolio` (`Projects`), `/services` (`Services`, redirect `/certificate` -> `/services`), `/contact` (`Contact`), title `<Page> — Anaya Bunga Kirana`.
- Header fixed translucent `#FAF6F0/95` + border `#E6CED2`, logo serif `Anaya.`, navigasi desktop & dropdown mobile, ikon LinkedIn (`https://www.linkedin.com/in/anaya-bunga-b7615a2a3/`), footer ringkas (`anayabunga.abk@gmail.com`, `@anayabungaa`, LinkedIn), tombol back-to-top bertema maroon/cream.

### `src/views/HomeView.vue`
- Greeting: `Halo, saya`
- Heading (Playfair Display): `Anaya Bunga Kirana`
- `TypeWriter` phrases: `["Communication Student", "Marketing & Brand Activation", "Sales Brand Ambassador", "Content Creator", "Creative Enthusiast"]` (cursor `#A63A50`).
- Ringkasan hero: *"Mahasiswa tingkat akhir S1 Ilmu Komunikasi dengan pengalaman lebih dari 4 tahun di industri FMCG, khususnya brand activation, sales promotion, marketing communication, dan produksi konten kreatif."*
- CTA: `ResumeButton` (`cvReady: false`, target `/CV_Anaya_Bunga_Kirana.pdf`) + `View Projects` (`/portfolio`).
- Portrait frame: lingkaran/arch soft pink `#F4C8CE` dengan border maroon halus & monogram `ABK` (siap diganti foto).
- Strip 4 highlight (match dengan jumlah konten aktual):
  1. `4+ thn` · `Pengalaman FMCG` · `Unilever · Brand Activation`
  2. `S1` · `Ilmu Komunikasi` · `USB YPKP Bandung`
  3. `5` · `Proyek & Kolaborasi` · `Campaign · Event · Creative`
  4. `2025` · `Founder & Owner` · `Sweet Repeats Fashion`

### `src/views/AboutView.vue`
- **About Me** (3 blok narasi dari Portfolio PDF hal. 2):
  - *Who Am I*: *"Saya ANAYA, individu yang komunikatif, adaptif, dan memiliki ketertarikan besar pada dunia komunikasi, pemasaran, serta industri kreatif. Sebagai mahasiswa Ilmu Komunikasi, saya senang mengeksplorasi ide, membangun relasi, dan memahami bagaimana sebuah pesan dapat menciptakan kesan serta memberikan pengaruh bagi orang lain."*
  - *What I Do*: *"Saya mengembangkan kemampuan di bidang komunikasi, pemasaran, dan promosi melalui pengalaman kerja maupun proyek akademik. Saya terbiasa berinteraksi dengan konsumen, memperkenalkan produk, membangun komunikasi yang efektif, serta mengembangkan ide kreatif untuk kebutuhan promosi dan branding."*
  - *What To Expect*: *"Saya menawarkan kombinasi antara kemampuan komunikasi, pengalaman lapangan, kreativitas, dan kemauan untuk terus berkembang. Saya mampu bekerja secara mandiri maupun dalam tim, terbuka terhadap tantangan baru, serta memiliki komitmen untuk memberikan kontribusi terbaik dalam setiap kesempatan."*
- **Personal Profile** (grid informasi hal. 3): Tempat Lahir `Bandung`, Tanggal Lahir `05 Agustus 2004`, Usia `22 Tahun`, Domisili `Bandung, Indonesia`, Tinggi Badan `153 cm`, Berat Badan `43 kg`.
- **Education Journey** (timeline vertikal hal. 4):
  1. `2010–2016` · SD — SD Negeri Cicadas 027 Bandung
  2. `2016–2019` · SMP — SMP Kartika XIX-1 Bandung
  3. `2019–2022` · SMA — SMA Negeri 10 Bandung
  4. `Sep 2022 – Sekarang` · S1 Ilmu Komunikasi (Kelas Karyawan) — Universitas Sangga Buana YPKP Bandung *(Mendalami Public Relations, Advertising, Journalism, Digital Communication, dan Marketing Communication)*
- **Experience** (2 tab interaktif):
  - Tab 1 **Reguler & Freelance**:
    1. **Sales Brand Ambassador (SBA) Reguler** — PT Sanjaya Tama Lestari (Unilever) · Bandung · `Juni 2022 – Jan 2026`: Edukasi & promosi produk Unilever di retail, dorong minat beli & konversi penjualan persuasif, kolaborasi supervisor & tim toko untuk ketersediaan stok, standar display, dan visibilitas promosi.
    2. **Content Creator – FMCG & Lifestyle** — Freelance / Personal Project · Bandung · `Jan 2024 – Sekarang`: Memproduksi konten kreatif untuk brand FMCG & lifestyle (Sunsilk, Lifebuoy, Rexona, Sunlight, Asana Booth); konsep storytelling visual, video pendek, dan konten Instagram dengan Canva & CapCut.
    3. **Founder & Owner** — Sweet Repeats (Preloved Fashion Online Shop) · Bandung · `Jan 2025 – Sekarang`: Merintis & mengelola bisnis preloved fashion berbasis Instagram (produk, pemasaran digital, content planning, komunikasi pelanggan, transaksi, pengemasan & pengiriman).
  - Tab 2 **Event & Activation**:
    1. **Brand Activation Staff (Project-Based) – WSP (All Unilever Brands)** — `Jul 2026 – Des 2026` · Griya Ujung Berung, Bandung
    2. **Event Staff (Project-Based) – SPG WSP** — `Feb 2026 – Mar 2026` · Unilever Home Care & WSP (undian interaktif & engagement toko)
    3. **Event Staff (Project-Based) – SPG Home Care** — `16 Mar 2026 – 27 Mar 2026` · Edukasi produk & promo Home Care Unilever
    4. **Event Staff (Project-Based) – SPG Pepsodent, BeautyFest** — `5 Mei 2026 – 18 Mei 2026` · Yoga Kepatihan, Bandung (brand activation 14 hari)
- **Skills & Tools** (2 tab interaktif dari CV hal. 2):
  - Tab 1 **Hard Skills** (11): `Brand Activation`, `Marketing Communication`, `Event Coordination`, `Direct Sales`, `Retail Marketing`, `Content Planning`, `Copywriting`, `Social Media Content`, `Canva`, `CapCut`, `Microsoft Office`.
  - Tab 2 **Soft Skills & Bahasa**: 7 soft skills (`Consumer Engagement`, `Persuasive Communication`, `Public Speaking`, `Team Collaboration`, `Time Management`, `Problem Solving`, `Adaptability`) + 2 bahasa (`Bahasa Indonesia — Native`, `English — Professional Working Proficiency`).

### `src/views/PortfolioView.vue`
- Filter kategori: `All`, `Campaign`, `Event`, `Creative`.
- 5 item (tanpa link repo/demo palsu; klik membuka modal detail dengan Escape key close):
  1. *(Spotlight, `Campaign`)* **Empower Her — Social Awareness Campaign** — Peran: `Project Campaigner` · Kampanye sosial kesadaran kesetaraan gender melalui Instagram, penyusunan pesan edukatif, copywriting persuasif, dan desain buku panduan kampanye. Skills: `Campaign Strategy`, `Copywriting`, `Social Media Communication`.
  2. *(`Event`)* **Digital Content Training — Online Seminar** — Peran: `Moderator` · Memandu diskusi interaktif antara narasumber dan audiens serta mengelola alur waktu acara sesuai rundown. Skills: `Public Speaking`, `Moderation`, `Event Management`.
  3. *(`Creative`)* **Short Movie Production — Academic Project** — Peran: `Set & Property Production` · Kolaborasi dengan sutradara merancang tata visual set produksi dan mengelola properti untuk mendukung penyampaian cerita. Skills: `Creative Production`, `Set Preparation`, `Team Collaboration`.
  4. *(`Creative`)* **Content Creation — FMCG & Lifestyle** — Peran: `Freelance Content Creator` · Periode: `Jan 2024 – Sekarang` · Produksi konten pendek & Instagram storytelling untuk Sunsilk, Lifebuoy, Rexona, Sunlight, serta Asana Booth menggunakan Canva dan CapCut. Skills: `Content Planning`, `Visual Storytelling`, `Canva`, `CapCut`.
  5. *(`Campaign`)* **Sweet Repeats — Preloved Fashion Online Shop** — Peran: `Founder & Owner` · Periode: `Jan 2025 – Sekarang` · Branding, promosi digital, content planning, layanan pelanggan, dan operasional bisnis preloved fashion berbasis Instagram. Skills: `Digital Marketing`, `Branding`, `Social Media Management`.

### `src/views/ServicesView.vue` (menggantikan `CertificateView.vue`)
- **My Services** (3 kartu bernomor `01`–`03`, Portfolio hal. 6):
  - `01` **Brand Promotion & Activation** — Interaksi langsung konsumen, product presentation, edukasi produk, dan brand activation untuk meningkatkan awareness & engagement.
  - `02` **Sales & Marketing** — Pendekatan penjualan persuasif, product knowledge, customer engagement, pelayanan konsumen, dan strategi promosi berorientasi target.
  - `03` **Content Creation** — Ide & produksi konten kreatif (konsep, storytelling visual, foto, video pendek, basic makeup & personal styling pendukung visual).
- **My Creative Capabilities** (4 kartu bernomor `01`–`04`, Portfolio hal. 7):
  - `01` **Social Media & Copywriting** — Perencanaan konten, copywriting persuasif, komunikasi digital, materi visual identitas & promosi brand.
  - `02` **Event & Communication Support** — Koordinasi aktivitas acara, komunikasi audiens, moderasi diskusi, pengelolaan rundown.
  - `03` **Beauty & Makeup** — Aplikasi makeup, personal grooming, penyesuaian tampilan sesuai konsep acara maupun visual.
  - `04` **Fashion & Modeling** — Pengalaman pemotretan brand fashion dan menampilkan outfit sesuai konsep visual serta promosi brand.
- **Additional Skills** (tabel 6 kategori, Portfolio hal. 7):
  - `Creative Tools`: Canva, CapCut
  - `Communication`: Public Speaking, Copywriting
  - `Marketing`: Direct Sales, Retail Marketing
  - `Content`: Content Planning, Visual Storytelling
  - `Beauty & Styling`: Makeup Application, Personal Grooming
  - `Professional`: Teamwork, Problem Solving, Time Management
- **My Goals** (3 pilar di atas band aksen `#F4C8CE`, Portfolio hal. 10):
  1. Terus mengembangkan kemampuan, memperluas pengalaman, dan meningkatkan kompetensi di bidang marketing communication, brand activation, dan industri kreatif.
  2. Mengeksplorasi ide, kreativitas, dan inovasi dalam content creation, branding, serta komunikasi digital untuk menghasilkan karya yang bernilai.
  3. Menjadi individu yang mampu memberikan kontribusi positif, membangun kolaborasi yang baik, dan menciptakan dampak melalui setiap kesempatan dan tanggung jawab.

### `src/views/ContactView.vue`
- Kartu editorial *Let's Connect*: *"Terima kasih telah meluangkan waktu untuk menjelajahi portofolio saya. Saya selalu terbuka untuk peluang baru, kolaborasi bermakna, dan proyek kreatif."*
- Email card `anayabunga.abk@gmail.com` + tombol *Copy Email*.
- Pill sosial: Instagram (`@anayabungaa`), WhatsApp (`+62895703173890`), LinkedIn (`anaya-bunga-b7615a2a3`).
- Hapus seluruh kode mati EmailJS, SweetAlert2, dan reCAPTCHA.

## 7. Verifikasi
- Jalankan `npm run lint` dan `npm run build` tanpa error.
- Pastikan tidak ada sisa hardcoded dark/blue (`#121212`, `#1e1e1f`, `#add8e6`, `blue-`) atau nama/kredensial lama (`Ramadika`, `ITENAS`, `ramadikaa`, `muhamadramadika`) di `src/` dan `public/index.html`.
- Cek visual responsif (mobile & desktop) atau pastikan class breakpoint (`sm:`, `md:`, `lg:`) tetap utuh di seluruh komponen.
