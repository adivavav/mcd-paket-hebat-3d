# DESIGN.md — McDonald's Indonesia "Paket HeBat" Interactive 3D Web Rebuild

> **Dokumen Acuan Tunggal (Single Source of Truth)** untuk seluruh proses perancangan, pengembangan, animasi, dan QA website rebuild **McDonald's Indonesia — Paket HeBat Beef Burger Deluxe**.  
> **Sumber Referensi:**
> 1. **Konten & Brand:** [McDonald's Indonesia — Paket HeBat Beef Burger Deluxe](https://www.mcdonalds.co.id/menu/paket-hebat-beef-burger-deluxe)
> 2. **Visual, Layout & Interaksi:** `uniq-burger-3d-website-showcase` (19 layar & interaksi taktil) + Instagram Reel `@genz.webdeveloper`
> 3. **Aturan Pipeline & Workflow:** `premium-website-workflow (2).pdf` (Metode 3-Round Build, Stack, dan 3D Pipeline)

---

## 1. Visi & Prinsip Desain (North Star)

**Satu Kalimat Arah Desain:**  
*"Website kuliner 3D taktil khas dapur hangat yang membuat pengunjung lapar sebelum membaca satu kata pun — memadukan seluruh konten autentik McDonald's Indonesia dengan pengalaman interaktif satu layar, satu mainan."*

### Tiga Pilar Utama (Diadopsi dari Uniq Burger)
1. **Everything Has Weight (Segalanya Punya Bobot):** Makanan jatuh dan mendarat dengan gravitasi nyata, jarum timbangan berayun, angka kalori (`kkal`) dan berat (`g`) bertambah secara real-time. Burger terasa lebih nyata saat punya bobot.
2. **One Screen, One Toy (Satu Layar, Satu Interaksi):** Setiap section memenuhi layar (`100svh`), memiliki **satu warna dinding dominan**, dan **tepat satu tugas interaktif** (swipe, tumpuk layer, balik halaman buku, timbang nampan, racik saus/minuman, sobek poster promo, balik blok foto, atau kemas pesanan). Dua ide besar tidak boleh berebut perhatian di satu layar.
3. **The Order Is the Ending (Pesanan adalah Klimaks):** Checkout tidak berhenti di teks *"Terima kasih"*. Pengunjung menyaksikan pesanannya dimasukkan ke dalam kantong kertas McDelivery, dicentang di struk, dilipat, dan disegel stiker nomor pesanan + poin MyM Rewards.

---

## 2. Sistem Warna & Material Permukaan

### Palet Warna Dinding Studio (Mood per Section)
Setiap section menggunakan dinding plester/matte hangat dengan **bayangan daun matahari yang bergerak pelan (drifting dappled leaf shadows)** agar permukaan tidak pernah terlihat datar.

| Token | Hex | Kegunaan Utama |
|---|---|---|
| `--wall-mcd-red` | `#C81912` | Hero *Paket HeBat*, Range *Burger*, Section *Order & Packing* |
| `--wall-mcd-red-deep` | `#7A120A` | Baris aktif tabel nutrisi, bayangan dalam, latar bawah poster promo |
| `--wall-gold-mustard` | `#E89B00` | Hero *PaNas 1*, Range *Ayam & Kentang*, Section *Timbangan & Nutrisi* |
| `--wall-terracotta` | `#E69F8A` | Section *Layer-by-Layer Beef Burger Deluxe* (hangat, kontras untuk teks merah) |
| `--wall-emerald` | `#0B6B3A` | Hero *Big Mac®*, Section *Racik Saus & Minuman* (dengan grid keramik dapur) |
| `--wall-ocean` | `#17688A` | Hero *Paket Keluarga*, Section *Blok Foto Dunia Mekdi* |
| `--wall-sand` | `#E5C58E` | Section *Footer Playground* (cahaya pasir hangat) |
| `--surface-cream` | `#FAF3E6` | Kertas struk, tiket navigasi, kartu menu, tombol CTA terang |
| `--surface-blush` | `#F8C5B8` | Kartu hero Bento, kotak statistik nutrisi |
| `--ink-espresso` | `#2B110D` | Teks utama di atas krem/kuning/pasir (kontras tinggi, lebih hangat dari `#000`) |
| `--ink-vermilion` | `#D92B11` | Angka raksasa (`648 kkal`), aksen aktif tiket dapur, stempel *"DITAMBAHKAN"* |
| `--accent-mcd-yellow` | `#FFC72C` | Aksen Golden Arches, highlight badge promo *"BANYAK UNTUNGNYA!"* |

### Material Dapur Nyata (Tactile Surface Rules)
- **Rel Tiket Dapur (Metallic Rail):** Gradien baja tipis di tepi paling atas viewport tempat tiket navigasi menggantung.
- **Kertas Tiket & Struk (Serrated Paper):** Kertas krem `#FAF3E6` dengan tepi bawah bergerigi (zig-zag `clip-path` / SVG) dan drop-shadow lembut.
- **Meja Kayu Hangat:** Tekstur kayu gelap hangat khusus untuk Section *Buku Menu Mekdi*.
- **Keramik Dapur Hijau:** Grid ubin halus pada Section *Racik Saus & Minuman*.
- **Kantong Kertas Kraft:** Tekstur kertas cokelat McDelivery untuk Section *Order & Packing*.

---

## 3. Tipografi & Hierarki

**Aturan Kontras Tipografi:** *Headline harus gemuk, padat, dan lantang; semua teks lainnya kecil, tenang, dan rapi.*

| Peran | Gaya & Font Rekomendasi | Ukuran Desktop | Ukuran Mobile | Karakteristik |
|---|---|---|---|---|
| **Mega Wall Display** | Ultra-bold condensed/chunky (`Anton` / `Archivo Black` / `Bricolage Grotesque 800`) | `clamp(7rem, 18vw, 18rem)` | `clamp(4.5rem, 22vw, 7rem)` | All-caps, tracking `-0.04em`, duduk **di belakang** objek makanan untuk efek kedalaman 3D |
| **Giant Metric Counter** | Ultra-bold chunky (`Archivo Black` / `Syne 800`) | `clamp(5rem, 13vw, 12rem)` | `clamp(3.2rem, 14vw, 5rem)` | `font-variant-numeric: tabular-nums` untuk angka `648 kkal`, `1.036 g` |
| **Section Headline** | Bold high-impact display (`Archivo Black` / `Plus Jakarta Sans 800`) | `clamp(2.5rem, 4.5vw, 4rem)` | `clamp(1.75rem, 7vw, 2.4rem)` | Line-height rapat `0.95` – `1.05`, rata kiri |
| **Card & Product Title** | Extra-bold geometric sans (`Plus Jakarta Sans 800`) | `1.25rem` – `1.75rem` | `1.1rem` – `1.35rem` | Tegas, mudah dibaca cepat |
| **Body & Deskripsi** | Clean geometric sans (`Plus Jakarta Sans 400/500`) | `0.875rem` – `1rem` | `0.875rem` | Line-height `1.5`, warna `--ink-espresso` atau `--surface-cream` |
| **Tabular Data (Harga, Gram, Nutrisi)** | `Plus Jakarta Sans 600/700` | `0.85rem` – `1.5rem` | `0.8rem` – `1.25rem` | Wajib `tabular-nums` agar angka tidak bergeser saat animasi counter berjalan |

---

## 4. Sistem Navigasi & State Global

### Persistent Top Kitchen Ticket Rail (Navbar)
- **Rel Logam:** Bar tipis selebar `100%` di `top: 0` (`z-index: 50`).
- **Kiri:** Logo **McDonald's Indonesia** (Golden Arches + sub-label *Mekdi*) yang terbang dari Preloader ke sudut kiri atas.
- **Tengah (Desktop):** 7 tiket kertas krem bergerigi di bawah yang menggantung dari rel:
  1. `Burger` *(Layer-by-Layer)*
  2. `Menu` *(Buku Menu)*
  3. `Pilihan` *(Bento Range)*
  4. `Nampan` *(Timbangan & Nutrisi)*
  5. `Racik` *(Saus & Minuman)*
  6. `Promo` *(Poster Sobek)*
  7. `Mekdi` *(Blok Foto & Cerita)*
  - **State Aktif:** Tiket berubah warna menjadi `--wall-mcd-red` dengan teks putih dan menggantung `6px–8px` lebih rendah dari tiket lain.
- **Kanan:**
  - Tombol toggle **Audio/SFX** (default: `muted` sesuai etika web).
  - **Tiket Pesanan Live:** Menampilkan ikon timbangan/kantong + total berat & kalori (`648 kkal` / `Pesan`) yang selalu sinkron di seluruh halaman. Klik untuk langsung meluncur ke Section *Order & Packing*.
- **Mobile (`< 768px`):** Tengah disederhanakan menjadi 1 tiket `Menu Bagian` (membuka drawer vertikal tiket) + tombol audio + tiket Pesanan Live.

### Satu State Pesanan Global (Single Order Store)
Sesuai pseudocode referensi: **setiap section menambah ke satu keranjang pesanan yang sama.**
- Menyimpan: `items[]` (id, nama, kategori, hargaRp, beratGram, kaloriKkal, gulaG, garamMg, lemakG, lemakJenuhG, qty, kustomisasi), `deliveryMode` (`mcdelivery` | `pickup`), `appliedComboSavings`, `myMPointsEarned`.
- Navbar menampilkan total berat/kalori secara real-time; section *Order* menampilkan total harga (`Rp`) dan rincian struk.

---

## 5. Peta 10 Section & Adaptasi Konten McDonald's Indonesia

Seluruh teks, produk, data nutrisi, dan informasi layanan diadopsi 100% dari **McDonald's Indonesia**, menggunakan bahasa Indonesia yang hangat, santai, dan menggugah selera.

```mermaid
flowchart LR
  P["0. Preloader"] --> S1["1. Hero: Swipe Paket HeBat"]
  S1 --> S2["2. Layer Burger + Nutrisi"]
  S2 --> S3["3. Buku Menu Mekdi"]
  S3 --> S4["4. Pilihan Menu (Bento)"]
  S4 --> S5["5. Timbangan & Nutrisi"]
  S5 --> S6["6. Racik Saus & Minuman"]
  S6 --> S7["7. Poster Promo Sobek"]
  S7 --> S8["8. Blok Foto Dunia Mekdi"]
  S8 --> S9["9. Pesan & Kemas McDelivery"]
  S9 --> S10["10. Footer Playground"]
```

### 0. Preloader & Transisi Masuk
- **Visual:** Layar putih bersih `#FFFFFF`. Logo McDonald's / elemen burger tersusun sepotong demi sepotong dari bawah ke atas, ditutup ledakan kecil partikel warna bahan (merah tomat, hijau selada, kuning keju/mustard).
- **Transisi:** Saat aset hero siap, logo melesat ke sudut kiri atas navbar dan tirai putih terbuka ke Hero.

### 1. Hero — Swipe the Combos (*Paket HeBat & Favorit Mekdi*)
- **Dinding & Mood:** Berubah warna mulus setiap kali pengunjung swipe/klik combo:
  1. **Paket HeBat Beef Burger Deluxe** *(Default — Dinding Merah McD `#C81912`)* — Teks raksasa di belakang: `HEBAT`  
     *Deskripsi asli McD:* "Burger dengan 100% daging sapi Australia dengan selada segar, tomat, acar timun, potongan bawang bombai dan mustard. Lengkap dengan small french fries dan small drink."  
     *Metrik:* `648 kkal` · Estimasi harga paket hemat.
  2. **PaNas 1 (Ayam McD)** *(Dinding Kuning Mustard `#E89B00`)* — Teks raksasa: `PANAS 1`  
     *Deskripsi:* "Ayam Goreng McD renyah (Krispy/Spicy), nasi hangat, dan minuman segar."
  3. **Big Mac® McSaver** *(Dinding Hijau Emerald `#0B6B3A`)* — Teks raksasa: `BIG MAC`  
     *Deskripsi:* "Dua lapis daging sapi 100% Australia, saus spesial Big Mac, selada, keju, acar, dan roti wijen tiga lapis."
  4. **McNuggets® Share Box** *(Dinding Biru Ocean `#17688A`)* — Teks raksasa: `NUGGETS`  
     *Deskripsi:* "Potongan daging ayam renyah keemasan dengan pilihan saus favorit dan kentang goreng."
- **Layout Bawah:** Kiri: Metrik besar (`648 kkal`) + deskripsi singkat. Tengah: Navigasi carousel `← HeBat · PaNas 1 · Big Mac · Nuggets →`. Kanan: Harga (`Rp ...`) + tombol CTA krem `Tambah ke Pesanan`.

### 2. Layer-by-Layer — *Bedah Beef Burger Deluxe & Kandungan Nutrisi*
- **Dinding:** Terracotta hangat `#E69F8A` dengan bayangan daun.
- **Interaksi Scroll (`GSAP ScrollTrigger`):** Saat pengguna scroll, **Beef Burger Deluxe** tersusun dari roti bawah ke atas lapis demi lapis (7–9 layer autentik sesuai komposisi McD Indonesia):
  1. Roti Bawah Panggang *(Toasted Heel)*
  2. 100% Daging Sapi Australia *(Australian Beef Patty)*
  3. Saus Mustard & Potongan Bawang Bombai
  4. Acar Timun Renyah *(Pickles)*
  5. Irisan Tomat Segar
  6. Selada Segar *(Fresh Lettuce)*
  7. Roti Atas Lembut *(Crown Bun)*
  8. *(Bonus paket di akhir scroll)* Small French Fries + Small Coca-Cola
- **Visual Tengah:** Angka raksasa vermilion `#D92B11` di belakang burger yang menghitung naik dari `0 kkal` → **`648,0 kkal`**.
- **Kolom Kiri:** Headline *"Tujuh lapis. Seratus persen sapi Australia."* + 1 baris cerita singkat tiap bahan yang baru mendarat.
- **Kolom Kanan:**
  - Daftar bahan per baris (nama bahan kiri, estimasi gram/kkal kanan); baris bahan yang baru mendarat menyala merah gelap `#7A120A` dengan teks putih.
  - **Panel 5 Kartu Nutrisi Resmi McD Indonesia** (toggle/summary di akhir stack):
    - Kalori: **`648,0 kkal`** | Gula: **`33,4 g`** | Garam: **`781,1 mg`** | Lemak: **`21,3 g`** | Lemak Jenuh: **`0,0 g`**
    - Tombol sekunder *"Lihat Disclaimer Uji Lab"* (membuka popover teks disclaimer resmi McD Indonesia tanpa memenuhi layar) + CTA *"Tambah Paket HeBat"*.

### 3. The Menu Book — *Buku Menu Mekdi*
- **Latar:** Meja kayu cokelat hangat dengan properti kentang goreng & minuman di tepi meja.
- **Interaksi:** Buku menu cetak terbuka di tengah; scroll (atau tombol panah `← / →`) membalik halaman per kategori resmi McD Indonesia:
  - Halaman 1: **Daging Sapi** (Paket HeBat Beef Burger Deluxe, Big Mac®, Cheeseburger, Double Cheeseburger)
  - Halaman 2: **Ayam** (PaNas 1, PaNas Spesial, McSpicy®, McNuggets®)
  - Halaman 3: **Sarapan Pagi** (Sausage McMuffin® with Egg, Egg McMuffin®, Hashbrown)
  - Halaman 4: **Camilan & Minuman** (French Fries, Apple Pie, Coca-Cola, McCafe Iced Latte)
  - Halaman 5: **Makanan Penutup & Happy Meal** (McFlurry® Oreo, Sundae, Happy Meal)
- **Detail Interaktif:** Hidangan utama halaman kiri tampil timbul/stand-up di atas kertas; klik item mana pun di halaman kanan untuk langsung memberi **stempel merah *"DITAMBAHKAN"*** dan memasukkannya ke pesanan.

### 4. The Range — *Pilihan Menu Favorit (Bento Grid)*
- **Tab Kategori Besar di Atas:** `Burger Sapi` (dinding Merah) · `Ayam & Camilan` (dinding Kuning) · `Paket HeBat & Keluarga` (dinding Hijau).
- **Transisi:** Mengganti tab membalik kartu (*card flip*) dan mengubah warna dinding studio secara halus.
- **Layout Bento:** 1 kartu vertikal besar di kiri + 1 kartu horizontal lebar di atas tengah + 4 kartu ukuran bervariasi dengan palet warna kartu bergantian (blush, krem, kuning, plum gelap).
- **Aksi:** Klik tombol lingkaran `+` untuk melempar item ke tiket pesanan di navbar (disertai animasi terbang/bounce ringan).

### 5. The Weighing Scale — *Rakit Nampan & Kalkulator Nutrisi*
*(Evolusi interaktif dari fitur `/nutrition` McDonald's Indonesia!)*
- **Dinding:** Kuning Mustard `#E89B00`.
- **Layout:**
  - **Kiri:** Grid 3×3 item McD (Beef Burger Deluxe, Big Mac®, PaNas 1, McNuggets®, French Fries, Coca-Cola, McFlurry®, Apple Pie, McCafe).
  - **Tengah:** Timbangan dapur retro berwarna merah McD. Setiap klik item di kiri menjatuhkan makanan tersebut ke piringan timbangan — jarum timbangan berayun sesuai bobot!
  - **Kanan:** Angka besar **Total Kalori (`kkal`) & Berat (`g`)**, persentase ringkas `% AKG Harian`, total harga (`Rp`), tombol `Kosongkan` dan `Masukkan Semua`.
  - **Smart Combo Detector:** Jika tumpukan di timbangan membentuk kombinasi paket (misal: *Beef Burger Deluxe + French Fries + Coca-Cola*), otomatis muncul pesan: **"Ini Paket HeBat! Kamu hemat Rp ..."**, dan harga langsung terkoreksi ke harga paket!

### 6. Racik Saus & Minuman — *Kustomisasi Paketmu*
*(Adaptasi autentik McDonald's Indonesia menggantikan section Pizza pada referensi Uniq Burger)*
- **Dinding:** Keramik dapur hijau emerald `#0B6B3A` dengan grid halus.
- **Tengah:** Nampan bundar overhead yang bisa diputar (*drag/spin*) menampilkan **McNuggets® + 3 Mangkuk Saus** atau **Upgrade Paket HeBat** (pilihan ukuran French Fries Small/Medium/Large + minuman Coca-Cola / Milo / McCafe Iced Coffee).
- **Interaksi:**
  - 3 tombol pilihan cepat di kiri bawah mengganti varian saus (*Barbeque*, *Sweet & Sour*, *Spicy*) atau minuman dengan animasi rotasi halus.
  - Saat scroll/drag, kentang/nugget mencelup ke saus dengan efek tarikan/stretch visual + counter perubahan kalori & harga real-time di kanan.

### 7. Tear-Off Offers — *Promo & Banyak Untungnya!*
- **Visual:** 5 poster promo full-screen yang lantang dengan judul melengkung, harga dilingkari, dan warna kontras tinggi. Di tepi kanan ada tab kertas sobek *"Sobek di sini"*.
- **Interaksi:** Poster terbelah/sobek di tengah secara dramatis (*torn-paper split animation*) menyingkap poster promo berikutnya di belakangnya. Otomatis berganti atau bisa di-swipe / pilih nomor `1–5`:
  1. **Paket HeBat Beef Burger Deluxe** (Merah)
  2. **Aplikasi McDonald's — Banyak Untungnya! (MyM Rewards)** (Hijau — tampilkan poin & kupon)
  3. **Dunia Mekdi — Student & Movie Club** (Kuning)
  4. **PaNas Spesial Hemat** (Biru)
  5. **McDelivery Gratis Ongkir / Promo Keluarga** (Terracotta)
- **Aksi:** Tombol `Ambil Promo Ini` langsung menambahkan promo ke keranjang pesanan.

### 8. Photo Blocks — *Makin Kenal Makin Sayang & Dunia Mekdi*
- **Dinding:** Biru Ocean `#17688A`.
- **Kanan:** Dinding grid blok 3D (5×6 kubus kecil) yang membentuk satu foto besar. Klik blok mana saja → efek gelombang (*ripple flip*) memutar seluruh dinding dari titik yang disentuh untuk menampilkan cerita berikutnya!
- **Kiri:** Headline singkat & cerita autentik McD Indonesia (diadopsi dari menu *Makin Kenal Makin Sayang* & *Dunia Mekdi*):
  1. *"100% Daging Sapi Australia"* — Kualitas bahan & sertifikasi halal/keamanan pangan.
  2. *"Kentang Keemasan, Selalu Hangat"* — Standar dapur & restoran kami.
  3. *"Kumpul Seru di Dunia Mekdi"* — Movie Club, Shopping Club, Student Club.
  4. *"Dunia Anak & Happy Meal"* — Momen keluarga di restoran McDonald's.
- **Bawah Kiri:** Thumbnail preview untuk lompat langsung ke cerita tertentu + CTA terkait.

### 9. Order & Live Packing — *Pesan & Kemas McDelivery*
- **Dinding:** Merah McD `#C81912`.
- **State 1 (Sebelum Pesan):**
  - **Kiri:** Kantong kertas kraft McDelivery terbuka dengan makanan mengintip di atasnya.
  - **Tengah:** Struk kertas bergerigi lengkap dengan daftar item, tombol `- 1 +`, total kalori (`kkal`), total berat (`g`), dan total harga (`Rp`).
  - **Kanan:** Headline *"Kirim ke mana?"*, toggle `Antar McDelivery` / `Ambil di Restoran`, form ringkas (`Nama`, `No. WhatsApp`, `Alamat / Pilih Lokasi`), dan tombol CTA `Pesan Sekarang, Rp ...`.
- **State 2 (Animasi Packing Live):**
  - Makanan masuk satu per satu ke dalam kantong kraft; setiap baris di struk mendapat tanda centang merah `✓`.
  - Mulut kantong melipat tertutup dan dicap **stiker segel bundar bernomor pesanan (misal `#264`)** + estimasi **Poin MyM Rewards** yang didapat.
  - Menampilkan catatan jujur bahwa ini mode simulasi + tombol alternatif *"Pesan Asli via Aplikasi McDonald's / McDelivery"* serta tombol *"Pesanan Baru"*.

### 10. Footer Playground — *Mekdi 3D & Tautan Resmi*
- **Dinding:** Cahaya pasir hangat `#E5C58E`.
- **Tengah:** Huruf 3D raksasa **`MEKDI`** berwarna merah menyala berdiri di lantai pasir; burger, kentang, nugget, dan gelas minuman berjatuhan dari atas dan bisa disentil/didorong menggunakan kursor mouse atau sentuhan jari (*2D/3D physics playground*).
- **Bawah (Rapi & Tenang):**
  - Kiri: *"Ayo, mainkan makanannya. Lalu pesan betulan."*
  - Tengah (Link lengkap McDonald's Indonesia): `Hubungi Kami`, `Tentang Kami`, `Newsroom`, `Karier`, `Layanan`, `Sertifikasi & Jaminan Kualitas`, `CSR`, `Aplikasi McDonald's`.
  - Kanan: Ikon sosial media resmi (Facebook, X, Instagram, YouTube, WhatsApp `+6281110514045`), badge **App Store & Google Play**, serta tombol `Pesan Sekarang`.
  - Bar paling bawah: `© 2026 McDonald's Indonesia` · `Syarat & Ketentuan` · `Kebijakan Privasi`.

---

## 6. Strategi Mobile-First & Ergonomi Ibu Jari

Sesuai aturan Uniq Burger (*Prompt 13*): **jangan sekadar mengecilkan versi desktop — setiap section punya tata letak vertikal khusus HP (`375px–430px`).**
- **Thumb Zone:** Tombol utama (`Tambah ke Pesanan`, switcher combo, pilihan promo `1–5`) diletakkan di bagian bawah layar agar mudah dijangkau ibu jari.
- **Gestur Alami:** Swipe horizontal untuk ganti combo di Hero dan menyobek poster di section Promo.
- **Buku Menu Mobile:** Menampilkan 1 halaman pada satu waktu (bukan 2 halaman menyempit).
- **Zero Clipping:** Tidak ada elemen atau teks terpotong bahkan pada layar pendek (`667px` height).
- **Performance Budget Mobile:** Efek partikel/fisika disederhanakan pada perangkat layar sentuh atau saat `prefers-reduced-motion: reduce` aktif.

---

## 7. Arsitektur Teknis & Pipeline Aset (Sesuai `premium-website-workflow.pdf`)

### Tech Stack
| Layer | Teknologi | Peran |
|---|---|---|
| **Framework** | **Next.js (App Router) + React + TypeScript** | Routing, struktur komponen, optimasi gambar & font |
| **Styling** | **Tailwind CSS + CSS Custom Properties** | Token warna dinding, grid Bento, clip-path kertas bergerigi |
| **Smooth Scroll** | **Lenis** | Scroll halus berbobot yang menyatu dengan GSAP |
| **Animation** | **GSAP + ScrollTrigger** | Layer-by-layer burger, membalik halaman buku, efek sobek poster, animasi packing |
| **3D / Interactive Visuals** | **Three.js / React Three Fiber** *(atau layered 2.5D parallax + WebGL canvas)* | Objek 3D interaktif, timbangan, blok foto 3D, huruf 3D footer |
| **Physics (Footer/Scale)** | **Matter.js** (2D ringan) atau **Rapier** (jika full 3D) | Makanan jatuh & bisa disentil di Footer Playground |
| **State Management** | **Zustand** (ringan) | Single Order Store (keranjang, berat, kalori, promo) |
| **Komponen UI** | Maksimal **2–3 komponen** pilihan (mis. dari 21st.dev / Magic UI), di-restyle penuh agar seragam | Menjaga konsistensi visual tanpa gaya campur-aduk |
| **Backend (Opsional Tahap Lanjut)** | Tahap 1: Client-side demo state; Tahap 2 (jika butuh simpan order/login/admin): **Supabase** | Sesuai prinsip *match backend to scope* |

### Pipeline Aset Visual & 3D
1. **Aset Foto / 2D Makanan:** Generate atau olah gambar studio resolusi tinggi dengan arahan konsisten pada 6 sumbu: *Lighting* (cahaya dapur hangat), *Mood* (menggugah selera), *Colors* (saturasi alami), *Camera Angle* (eye-level untuk burger/hero, top-down untuk nampan/racik), *Environment* (transparan PNG/WebP), *Style* (fotorealistis).
2. **Aset 3D (Jika Menggunakan Full WebGL):**
   - Generate mesh awal via **Tripo AI** → bersihkan & retopologi di **Blender** → **beri nama tiap bagian** (mis. `bun_bottom`, `patty_beef`, `pickles`, `tomato`, `lettuce`, `bun_top`) agar GSAP/Three.js bisa menganimasikan per layer → bake texture atlas → ekspor **glTF/GLB** dengan kompresi **Draco / Meshopt**.
3. **Kompresi Wajib:** Semua gambar dikonversi ke **WebP/AVIF**, video/loop dikompres, dan model 3D di bawah target ukuran ringan agar *first screen* terbuka cepat (*the first screen comes first, the rest follows*).

---

## 8. Rencana Eksekusi: Metode 3-Round Build (Aturan Wajib Workflow)

Kita **tidak** membangun seluruh website dalam satu kali tembak. Setiap fase diselesaikan dan diverifikasi sebelum naik ke fase berikutnya:

### Round 1 — Structure (Kerangka & Konten)
- Setup proyek Next.js + Tailwind + token warna/tipografi di `globals.css`.
- Bangun **Single Order Store** (Zustand) dengan seluruh data menu & nutrisi resmi McDonald's Indonesia.
- Bangun struktur lengkap **10 Section** + **Persistent Kitchen Ticket Navbar** + tata letak responsif Desktop & Mobile.
- **Belum ada animasi kompleks atau 3D berat** — pastikan layout, grid, keterbacaan, dan alur keranjang sudah solid 100%.

### Round 2 — Motion & 3D (Gerak & Interaksi)
- Integrasikan **Lenis** + **GSAP ScrollTrigger**.
- Hidupkan interaksi utama per section:
  - Preloader logo stack → terbang ke navbar.
  - Hero combo swipe + transisi warna dinding + bayangan daun bergerak.
  - Scroll-driven **Beef Burger Deluxe layer-by-layer** + live counter `0 → 648,0 kkal`.
  - Flip halaman **Buku Menu** & stempel *"DITAMBAHKAN"*.
  - Flip kartu **Bento Range**.
  - **Timbangan & Kalkulator Nutrisi** (jarum berayun + auto-deteksi hemat Paket HeBat).
  - **Racik Saus & Minuman** (rotasi nampan).
  - **Poster Promo Sobek** di tengah.
  - **Blok Foto 3D** ripple flip.
  - **Animasi Packing McDelivery** (kantong melipat + segel nomor pesanan).
  - **Footer Playground** (huruf 3D + makanan bisa disentil).

### Round 3 — Polish & QA (Penyempurnaan)
- Haluskan *landing physics* (sesuai pesan pembuat Uniq Burger: *"A good landing says more than a long flight"*).
- Audit kontras warna, hover/focus state, aksesibilitas keyboard, dan `prefers-reduced-motion`.
- Uji performa di mobile viewport (`375px`) dan desktop (`1440px`), pastikan 0 error konsol dan aset terkompresi optimal.

---

## 9. Checklist Verifikasi Sebelum Deploy
- [ ] Seluruh konten utama McDonald's Indonesia (*Paket HeBat Beef Burger Deluxe*, 5 angka nutrisi resmi, disclaimer lab, rekomendasi menu, promo Aplikasi McD/MyM Rewards, link footer & WhatsApp resmi) tampil akurat.
- [ ] Navigasi tiket dapur selalu sinkron dengan section aktif dan total pesanan global.
- [ ] Setiap section memegang prinsip *1 layar, 1 warna dominan, 1 interaksi utama*.
- [ ] Mobile layout nyaman dijangkau ibu jari dan tidak ada elemen terpotong.
- [ ] Semua fitur baru (kustomisasi paket, kalkulator nutrisi timbangan, simulasi packing & poin MyM Rewards) bekerja mulus dari awal hingga akhir.
