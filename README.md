# Hammam — Personal Developer Portfolio

Website portofolio web developer modern, responsif, dan interaktif yang dirancang tanpa framework berat (pure frontend) dengan konsep **3 halaman terintegrasi**, transisi **3 video background sinematik otomatis**, rak kaset 3D **Vasari VHS Shelf**, serta sistem **3D Orbit Sphere** dengan fisika inersia dan *Live Code Mode*.

---

## Deskripsi Singkat Project

Project ini merupakan website portofolio pribadi **Hammam (Web Developer)** yang menampilkan profil, keahlian teknologi, galeri proyek web, serta eksperimen antarmuka CSS3 & JavaScript modern:

1. **Halaman 1 — Profil, Dedikasi & Tech Stack**
   - Foto profil dengan efek *magnetic holographic glare* dan indikator status *live visualizer*.
   - Ringkasan kompetensi inti (HTML5, CSS3, Tailwind CSS, JavaScript, PHP) serta modal **Tentang Saya** dan **Hubungi Saya**.
2. **Halaman 2 — Karya Web (Vasari VHS 3D Shelf)**
   - Galeri proyek dalam bentuk rak kaset VHS 3D interaktif yang mendukung klik langsung, tombol navigasi, panah keyboard (`←` `→`), dan *touch swipe* di perangkat mobile.
   - Menampilkan 4 proyek unggulan: **J.A.R.V.I.S Virtual Assistant**, **Gorio Grio Es - Finance System**, **SIUUU Discipline Tracker**, dan **Hermes-Agent Platform**, lengkap dengan *lightbox* resolusi penuh.
3. **Halaman 3 — Motion & Tech (3D Orbit Sphere)**
   - Sistem tata surya 3D interaktif yang mengorbitkan **CapCut, HTML5, CSS3, JavaScript, Laravel (PHP), dan Real Madrid / CR7 Matchday**.
   - Mendukung **drag-to-spin dengan fisika inersia**, kontrol *pause/play* & kecepatan (`1x` / `2x`), latar partikel bintang berbasis **HTML5 Canvas**, serta mode switcher **[Visual Image]** dan **[Live Code Mode]**.
4. **3-Page Background Video Crossfade**
   - Setiap halaman memiliki video latar berbeda yang berpindah otomatis (*smooth crossfade*) saat pengguna melakukan scroll atau menggunakan tombol switcher di header, dilengkapi kontrol kecerahan overlay, audio mute/unmute, dan *autoplay recovery* agar kompatibel di berbagai hosting serta browser mobile.

---

## Teknologi yang Digunakan

| Kategori | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Markup** | **HTML5** | Struktur halaman semantik (`header`, `nav`, `section`, `footer`) |
| **Styling** | **CSS3** & **Tailwind CSS (CDN)** | Layout responsif, *glassmorphism*, 3D CSS transforms, animasi keyframe, *custom properties* |
| **Interaktivitas** | **JavaScript (ES6+)** | Animasi 3D VHS & Orbit Sphere, fisika *inertia drag*, manajemen state, scroll detection, modal & lightbox |
| **Grafis 2D** | **HTML5 Canvas API** | Animasi partikel *stardust* pada panggung Orbit Sphere |
| **Ikon & Tipografi** | **Lucide Icons** & **Google Fonts** | Ikon vektor bersih dan font *Plus Jakarta Sans* + *Space Grotesk* |

---

## Struktur Folder

Project disusun secara modular mengikuti standar pemisahan antara struktur (HTML), tampilan (CSS), logika & data (JS), dan aset media (`assets/`):

```text
portovolio/
├── index.html                          # Halaman utama (HTML5 semantik)
├── README.md                           # Dokumentasi project
├── .gitignore                          # Daftar file yang diabaikan Git
├── css/
│   └── style.css                       # Custom CSS3 (glassmorphism, 3D VHS, 3D Orbit, animasi)
├── js/
│   ├── data.js                         # Data proyek VHS & node teknologi Orbit Sphere
│   └── main.js                         # Logika interaktif, 3D physics, canvas, video & modal
└── assets/
    ├── images/
    │   ├── profile.jpg                 # Foto profil utama
    │   ├── football/
    │   │   └── cr7_football_1.jpg      # Visual Real Madrid / CR7 Matchday
    │   ├── projects/
    │   │   ├── discipline_tracker.jpg  # Preview SIUUU Discipline Tracker
    │   │   ├── gorio_finance.png       # Preview Gorio Grio Es - Finance System
    │   │   ├── hermes_agent.jpg        # Preview Hermes-Agent Platform
    │   │   └── jarvis.png              # Preview J.A.R.V.I.S Virtual Assistant
    │   └── tech/
    │       ├── capcut_logo.png         # Visual CapCut Pro
    │       ├── css_style.jpg           # Visual CSS3
    │       ├── html_code.webp          # Visual HTML5
    │       ├── javascript_code.jpg     # Visual JavaScript
    │       └── laravel_logo.jpg        # Visual Laravel / PHP
    └── videos/
        ├── ronaldo_main.mp4            # Video background Halaman 1 (Profil)
        ├── ronaldo_page2.mp4           # Video background Halaman 2 (Karya VHS)
        └── ronaldo_page3.mp4           # Video background Halaman 3 (Orbit Sphere)
```

---

## Langkah Menjalankan Project

Project ini tidak memerlukan instalasi dependensi backend atau proses build (*zero-build static web*). Anda dapat menjalankannya dengan salah satu cara berikut:

### 1. Clone Repository
```bash
git clone https://github.com/hammampp36-dot/portovolio-hammam-260558302018.git
cd portovolio-hammam-260558302018
```

### 2. Jalankan Menggunakan Local Server (Direkomendasikan)
Menggunakan local server disarankan agar pemutaran video dan fitur browser berjalan optimal seperti di lingkungan hosting.

- **Opsi A — VS Code Live Server**
  1. Buka folder project di **Visual Studio Code**.
  2. Install ekstensi **Live Server** (Ritwick Dey).
  3. Klik kanan pada file `index.html` lalu pilih **Open with Live Server**.

- **Opsi B — Menggunakan Node.js (`npx serve`)**
  ```bash
  npx serve -l 5500
  ```
  Lalu buka `http://localhost:5500` di browser.

- **Opsi C — Menggunakan Python**
  ```bash
  python -m http.server 5500
  ```
  Lalu buka `http://localhost:5500` di browser.

### 3. Membuka Langsung di Browser
Klik dua kali file `index.html` untuk membukanya langsung di Google Chrome, Microsoft Edge, Firefox, atau Safari. *(Pastikan perangkat terhubung internet untuk memuat CDN Tailwind CSS, Google Fonts, dan Lucide Icons.)*

---

## Deployment (Hosting)

Repository ini sudah siap langsung di-deploy ke layanan hosting statis seperti:
- **GitHub Pages**: Masuk ke *Settings → Pages → Branch: `main` (`/root`)* lalu simpan.
- **Netlify / Vercel**: Hubungkan repository GitHub ini dan deploy tanpa perlu konfigurasi *build command*.

---

## Author

**Hammam** — Web Developer
- GitHub: [@hammampp36-dot](https://github.com/hammampp36-dot)
- Email: `hammamp36@gmail.com`
