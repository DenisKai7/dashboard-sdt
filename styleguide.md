# UI/UX Style Guide — Shelter Jobdesc & Performance Tracker
**Referensi Visual:** Company Profile Shelter Training Center 2026 (`www.sheltertrainingcenter.id`)  
**Tagline Brand:** *Where Human Capital & Technology Converged*  
**Karakter Visual:** Korporat Profesional, Tegas, Terpercaya, Modern & Adaptif Teknologi

---

## 1. Palet Warna (Brand Color System)

Diambil langsung dari palet resmi Company Profile Shelter Training Center (biru tua royal/navy pada latar profil & badge jenjang Gada, biru cerah aksen teknologi, serta putih bersih dengan kontras tinggi):

| Token Nama | Hex Code | Tailwind Class | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **Shelter Navy Deep** | `#0A1931` | `bg-[#0A1931]` | Sidebar navigasi utama, header gelap, tombol primer |
| **Shelter Royal Blue** | `#0D2B6B` | `bg-[#0D2B6B]` / `text-[#0D2B6B]` | Judul section utama, angka statistik KPI, aksen gradient hero |
| **Shelter Tech Blue** | `#0284C7` / `#0EA5E9` | `bg-sky-600` / `text-sky-600` | Aksen interaktif, ikon teknologi, progress bar, hover state |
| **Shelter Ice Tint** | `#EFF6FF` / `#F0F9FF` | `bg-sky-50` / `bg-blue-50/70` | Latar kartu sorotan, badge sub-divisi SDT/STC |
| **Canvas Light** | `#F4F7FB` | `bg-[#F4F7FB]` | Latar belakang utama halaman (*clean corporate surface*) |
| **Card Pure White** | `#FFFFFF` | `bg-white` | Permukaan kartu KPI, tabel data, modal dialog |
| **Text Primary** | `#0F172A` | `text-slate-900` | Judul utama (wajib kontras tinggi, dilarang teks abu-abu pudar di atas putih) |
| **Text Secondary** | `#475569` | `text-slate-600` | Subjudul, label metadata, deskripsi sekunder |

### Warna Status Semantik:
* **Completed / Done:** Emerald (`bg-emerald-50 text-emerald-700 border-emerald-200`)
* **In Progress:** Shelter Tech Blue (`bg-sky-50 text-sky-700 border-sky-200`)
* **Waiting Review / Revision:** Amber (`bg-amber-50 text-amber-800 border-amber-200`)
* **Blocked / Overdue:** Rose/Red (`bg-red-50 text-red-700 border-red-200`)

---

## 2. Tipografi & Hierarki Teks

Menggunakan font sans-serif geometris modern (**Plus Jakarta Sans** / **Inter** / system sans-serif) yang tegas dan mudah dibaca di lapangan maupun ruang kontrol:

* **Page Title (`h1` / `h2`):** `text-xl sm:text-2xl font-bold tracking-tight text-[#0D2B6B]` (Kontras tinggi, tidak pernah transparan/pudar).
* **Section Heading (`h3`):** `text-base font-bold text-slate-900`.
* **KPI Metric Number:** `text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0D2B6B] tabular-nums`.
* **Uppercase Eyebrow / Tagline:** `text-[11px] font-bold uppercase tracking-widest text-sky-400` (pada sidebar gelap) atau `text-sky-700` (pada latar terang).
* **Body & Table Text:** `text-xs sm:text-sm text-slate-700 leading-relaxed`.

---

## 3. Layout, Grid & Responsivitas (Full-View Multi-Device)

1. **Full-Viewport Shell:**
   * Root container wajib menggunakan `min-h-dvh w-full flex flex-col lg:flex-row bg-[#F4F7FB]` (menghindari `max-w-*` yang menyempitkan layar dan mencegah overflow horizontal `overflow-x-hidden`).
2. **Breakpoint Adaptif:**
   * **Mobile (`< 640px`):**
     * Navigasi menggunakan **Sticky Top Header + Slide-Over Drawer Menu** (tidak memakan ruang vertikal layar).
     * Grid kartu KPI: `grid-cols-1` atau `grid-cols-2 gap-3`.
     * Tabel data dibungkus `overflow-x-auto` dan dilengkapi tampilan ringkas yang nyaman digeser.
   * **Tablet (`640px – 1023px`):**
     * Navigasi tetap memakai **Drawer / Top Bar** agar area kerja tabel dan grafik tetap lebar.
     * Grid kartu KPI: `sm:grid-cols-2 lg:grid-cols-4 gap-4`.
     * Panel deteksi bottleneck: `md:grid-cols-2 gap-4`.
   * **Desktop (`>= 1024px`):**
     * **Fixed-width Left Sidebar (`w-64 shrink-0`)** dengan tinggi penuh `lg:h-dvh lg:sticky lg:top-0` agar ukuran teks judul sidebar proporsional (`text-lg`, tidak membesar raksasa) dan konten utama mengisi 100% sisa lebar layar (`flex-1 min-w-0`).

---

## 4. Gaya Komponen (Cards, Buttons, Badges)

* **Cards:** `bg-white rounded-2xl border border-slate-200/80 shadow-xs` dengan aksen garis atas atau ikon berlatar `#EFF6FF` (`text-[#0D2B6B]`).
* **Primary Action Button:** `bg-[#0D2B6B] hover:bg-[#0A1931] text-white font-semibold rounded-xl px-4 py-2.5 shadow-xs transition`.
* **Filter Pill / Segmented Control (`ALL` / `SDT` / `STC`):** Menggunakan gaya *pill* korporat biru Shelter (`bg-sky-500 text-white` saat aktif di sidebar gelap).