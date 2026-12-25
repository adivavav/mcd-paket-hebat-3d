# Mekdi 3D — Paket HeBat Interactive Food Showcase

![Poster Promosi Paket HeBat 3D](./public/images/poster-promosi-paket-hebat-3d.png)

Interactive 3D food showcase web application built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, **GSAP + ScrollTrigger**, **Lenis**, **Zustand**, and **Three.js**.

> **Catatan:** Proyek ini adalah **proyek dummy / portofolio interaktif** yang bersifat mandiri (self-contained) tanpa tautan keluar ke situs resmi pihak ketiga dan tanpa transaksi pembayaran nyata.

## Fitur Utama

- **Kitchen Ticket Rail Navbar**: Navigasi bergaya rel struk dapur dengan keranjang cepat mengapung (`Keranjang Cepat`) dan aksi `Batalkan` (Undo).
- **Hero Combos Showcase**: 4 paket unggulan (*Paket HeBat Beef Burger Deluxe*, *PaNas 1*, *Big Mac®*, *McNuggets®*) dengan tipografi latar reflektif.
- **7-Layer 3D Scroll Burger Assembly**: Perakitan 7 lapisan burger secara bertahap mengikuti scroll lengkap dengan penghitung kalori real-time (`0 → 648,0 kkal`) dan rincian nutrisi.
- **3D Turning Magazine Menu**: Katalog menu bergaya majalah cetak 3D yang bisa dibalik dengan stempel `DITAMBAHKAN ×N`.
- **6-Card Bento / Mobile Carousel**: Rekomendasi menu responsif (grid Bento di desktop, carousel horizontal di mobile).
- **Interactive Paper-Tear Promo**: Kupon promo dengan animasi sobekan kertas GSAP 2 tahap.
- **2-Step Interactive Checkout & Sealed Kraft Parcel**: Pilihan *McDelivery* atau *Drive-Thru* (15 outlet), simulasi metode pembayaran (QRIS, VA, Kartu, COD), dan kemasan kraft tersegel otomatis.
- **3D Promotional Poster (`/poster`)**: Panggung WebGL Three.js 16:9 dengan lembaran website melengkung kurva-S.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Deploy ke GitHub Pages

Proyek ini sudah dikonfigurasi untuk **Next.js Static Export** melalui GitHub Actions (`.github/workflows/deploy.yml`). Setiap push ke branch `main` atau `master` akan otomatis membangun dan men-deploy situs statis ke GitHub Pages.
