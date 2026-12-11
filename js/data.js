/**
 * ==========================================================================
 * HAMMAM DEVELOPER PORTFOLIO - PORTFOLIO & ORBIT DATA MODULE
 * Menyimpan daftar karya proyek (Halaman 2 VHS) & node teknologi (Halaman 3)
 * ==========================================================================
 */

// Data Karya & Proyek (Halaman 2 - Vasari VHS 3D Shelf)
const projects = [
  {
    id: "01",
    title: "J.A.R.V.I.S Virtual Assistant",
    kanji: "人工知能音声 // VOICE INTELLIGENCE",
    decade: "2026 ARCHIVE",
    badge: "AI ASSISTANT",
    image: "assets/images/projects/jarvis.png",
    liveUrl: "",
    desc: "Aplikasi asisten virtual cerdas berbasis web yang mampu merespons perintah teks maupun input suara (Voice Command) interaktif dengan antarmuka futuristik.",
    tech: ["HTML5", "CSS3", "JavaScript", "Web Speech API"]
  },
  {
    id: "02",
    title: "Gorio Grio Es - Finance System",
    kanji: "財務管理システム // CASHFLOW & DEBT",
    decade: "2026 ARCHIVE",
    badge: "FINANCE SYSTEM",
    image: "assets/images/projects/gorio_finance.png",
    liveUrl: "https://sprightly-tapioca-35b822.netlify.app",
    desc: "Sistem pembukuan dan kasir pencatat keuangan harian, piutang pelanggan, dan arus kas UMKM dengan metode pembayaran dan riwayat transaksi.",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "Netlify Deployment"]
  },
  {
    id: "03",
    title: "SIUUU Discipline Tracker",
    kanji: "週間規律記録 // COLD EDIT MENTALITY",
    decade: "2026 ARCHIVE",
    badge: "HABIT TRACKER",
    image: "assets/images/projects/discipline_tracker.jpg",
    liveUrl: "",
    desc: "Web app jadwal kedisiplinan dan rutinitas workout mingguan berfokus pada CR7 Mindset lengkap dengan capaian mingguan dan antarmuka responsif.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"]
  },
  {
    id: "04",
    title: "Hermes-Agent Platform",
    kanji: "自律型エージェント // RETRO PIXEL ART",
    decade: "2026 ARCHIVE",
    badge: "AI PLATFORM",
    image: "assets/images/projects/hermes_agent.jpg",
    liveUrl: "",
    desc: "Konsep antarmuka agen digital cerdas dengan perpaduan tipografi retro pixel-art dan avatar visual modern untuk platform Techsauce.",
    tech: ["HTML5", "Modern CSS", "UI Design", "Retro Styling"]
  }
];

// Data Node Teknologi & Visual (Halaman 3 - Orbit Sphere 3D)
const orbitItems = [
  {
    id: "capcut",
    category: "MOTION SUITE // 2026 EDITION",
    title: "CapCut Cinematic Video Motion",
    desc: "Pembuatan video editing berkecepatan tinggi dengan kurva kecepatan (velocity curve), sinkronisasi beat audio, color grading sinematik, dan transisi mulus khusus konten sepak bola Cristiano Ronaldo.",
    engine: "CapCut Pro Studio",
    optics: "4K 60FPS Ultra-Crisp",
    perf: "Velocity Smooth Sync",
    focus: "CR7 Cold Edit Perfection",
    image: "assets/images/tech/capcut_logo.png",
    tag: "01 // CAPCUT",
    bottomLabel: "CapCut Official Pro Logo",
    codeFile: "cr7_velocity_timeline.json",
    codeSnippet: `// CAPCUT TIMELINE CONFIG // VELOCITY & AUDIO BEAT SYNC
{
  "project": "CR7_Cold_Mentality_2026",
  "resolution": "2160x3840 (4K 9:16)",
  "frameRate": 60,
  "velocityCurve": {
    "type": "Custom_Bezier_Speed",
    "keyframes": [
      { "time": "00:00.00", "speed": 1.0 },
      { "time": "00:01.20", "speed": 0.2, "ease": "ease-out" },
      { "time": "00:01.80", "speed": 3.5, "ease": "snap-in" }
    ]
  },
  "audioBeatSync": {
    "track": "phonk_drift_bass.wav",
    "flashOnImpact": true,
    "glowRGB": "rgba(245, 158, 11, 0.9)"
  }
}`
  },
  {
    id: "html5",
    category: "FRONTEND ARCHITECTURE // CORE",
    title: "HTML5 Semantic Code & Tags",
    desc: "Fondasi markup web semantik, struktur dokumen bersih, standarisasi elemen modern W3C, aksesibilitas tinggi, dan integrasi komponen responsif di seluruh resolusi.",
    engine: "HTML5 Semantic Tags",
    optics: "W3C Standard Markup",
    perf: "Fast DOM Parsing",
    focus: "Accessible & Clean Code",
    image: "assets/images/tech/html_code.webp",
    tag: "02 // HTML5",
    bottomLabel: "HTML5 Semantic Tags & Code",
    codeFile: "semantic_architecture.html",
    codeSnippet: `<!-- SEMANTIC HTML5 ARCHITECTURE // W3C STANDARD -->
<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hammam | Developer Portfolio</title>
  </head>
  <body class="bg-zinc-950 text-white antialiased">
    <!-- Sheer Floating Navigation -->
    <header role="banner" class="fixed top-3 inset-x-0 z-50">
      <nav aria-label="Main Navigation" class="flex justify-between items-center">
        <a href="#halaman1" class="font-bold text-amber-400">HAMMAM</a>
        <div class="flex items-center gap-1.5" role="menubar">
          <a href="#halaman1" role="menuitem">Profil</a>
          <a href="#halaman2" role="menuitem">Karya VHS</a>
          <a href="#halaman3" role="menuitem">Orbit Sphere</a>
        </div>
      </nav>
    </header>
  </body>
</html>`
  },
  {
    id: "css3",
    category: "STYLING & DESIGN // VISUAL",
    title: "CSS3 & Modern Layouting Architecture",
    desc: "Perancangan tata letak visual modern dengan CSS Grid, Flexbox, Tailwind utility classes, efek glassmorphism, transisi halus, serta animasi 3D transform.",
    engine: "CSS3 & Tailwind Utility",
    optics: "Pixel-Perfect Layout",
    perf: "Hardware Acceleration",
    focus: "Modern Responsive UI",
    image: "assets/images/tech/css_style.jpg",
    tag: "03 // CSS3",
    bottomLabel: "CSS3 Layout & Visual Styling",
    codeFile: "modern_styling_engine.css",
    codeSnippet: `/* MODERN CSS3 // 3D ORBIT PERSPECTIVE & GLASSMORPHISM */
.orbit-stage-wrapper {
  perspective: 1200px;
  perspective-origin: 50% 50%;
  transform-style: preserve-3d;
}

.orbit-node-item {
  position: absolute;
  transform-style: preserve-3d;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  background: rgba(18, 18, 22, 0.65);
  border: 1.5px solid rgba(245, 158, 11, 0.4);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8),
              inset 0 1px 2px rgba(255, 255, 255, 0.15);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.35s ease;
  will-change: transform, opacity;
}

.orbit-node-item:hover,
.orbit-node-item.is-focused {
  border-color: #f59e0b;
  box-shadow: 0 0 35px rgba(245, 158, 11, 0.75);
}`
  },
  {
    id: "javascript",
    category: "CLIENT ENGINE // REACTIVE",
    title: "JavaScript ES6+ & DOM Dynamics",
    desc: "Pemrograman logika interaktif sisi klien, manipulasi DOM real-time, event listener dinamis, pemrosesan API modern (Web Speech API, Fetch, LocalStorage), dan animasi 3D perspective.",
    engine: "Modern JavaScript (ES6+)",
    optics: "Sub-16ms Event Loop",
    perf: "Reactive State Management",
    focus: "Interactive 3D Perspective",
    image: "assets/images/tech/javascript_code.jpg",
    tag: "04 // JAVASCRIPT",
    bottomLabel: "JavaScript Client Engine & Logic",
    codeFile: "orbit_physics_engine.js",
    codeSnippet: `// JAVASCRIPT ES6+ // 3D ORBIT INERTIA & KINETIC ENGINE
class OrbitUniverse {
  constructor(nodeList, options = {}) {
    this.nodes = Array.from(nodeList);
    this.angle = 0;
    this.velocity = 0;
    this.friction = options.friction || 0.94;
    this.baseSpeed = options.speed || 0.007;
  }

  applyForce(deltaX) {
    this.velocity = deltaX * 0.004;
    this.angle += deltaX * 0.007;
  }

  tick() {
    this.velocity *= this.friction;
    this.angle += this.baseSpeed + this.velocity;

    const count = this.nodes.length;
    const step = (Math.PI * 2) / count;

    this.nodes.forEach((node, idx) => {
      const theta = this.angle + idx * step;
      const x = Math.cos(theta) * 220;
      const y = Math.sin(theta) * 82;
      const z = Math.sin(theta) * 140;
      node.style.transform = \`translate3d(\${x.toFixed(1)}px, \${y.toFixed(1)}px, \${z.toFixed(1)}px)\`;
    });
  }
}`
  },
  {
    id: "laravel",
    category: "BACKEND STACK // ENTERPRISE",
    title: "PHP 8.3 & Laravel 11 Framework",
    desc: "Pengembangan backend kokoh dengan PHP modern dan Laravel 11. Implementasi Eloquent ORM, migrasi database, RESTful API routing, autentikasi aman, dan pengolahan data transaksi.",
    engine: "PHP 8.3 & Laravel 11",
    optics: "RESTful Endpoints & Blade",
    perf: "Optimized Eloquent Queries",
    focus: "Security & Clean Code MVC",
    image: "assets/images/tech/laravel_logo.jpg",
    tag: "05 // LARAVEL",
    bottomLabel: "Laravel 11 PHP Backend Architecture",
    codeFile: "PortfolioShowcaseController.php",
    codeSnippet: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Project;
use App\\Models\\TechSkill;
use Illuminate\\View\\View;

class PortfolioShowcaseController extends Controller
{
    /**
     * Render the 3D Orbit Sphere Portfolio Showcase
     */
    public function __invoke(): View
    {
        $techStacks = TechSkill::active()->ordered()->get();
        $showcases  = Project::published()
                             ->with(['tags', 'metrics'])
                             ->latest()
                             ->take(6)
                             ->get();

        return view('pages.orbit-sphere', compact('techStacks', 'showcases'));
    }
}`
  },
  {
    id: "football",
    category: "ATHLETIC MENTALITY // CR7 FOCUS",
    title: "Real Madrid & Cristiano Ronaldo Matchday",
    desc: "Inspirasi dedikasi tanpa kompromi, mentalitas juara Real Madrid, dan aksi lapangan Cristiano Ronaldo yang menjadi pendorong etos kerja serta konsistensi dalam coding setiap hari.",
    engine: "Real Madrid Mentality",
    optics: "High-Definition Action",
    perf: "Relentless Consistency",
    focus: "Hard Work Beats Talent",
    image: "assets/images/football/cr7_football_1.jpg",
    tag: "06 // REAL MADRID",
    bottomLabel: "Real Madrid Matchday Focus",
    codeFile: "cr7_mentality_matrix.json",
    codeSnippet: `// REAL MADRID C.F. // CR7 MENTALITY & DISCIPLINE DATA
{
  "legend": "Cristiano Ronaldo dos Santos Aveiro",
  "role": "Real Madrid All-Time Top Scorer",
  "records": {
    "goals": 450,
    "appearances": 438,
    "champions_league_trophies": 4,
    "ballon_d_or_with_madrid": 4
  },
  "guiding_creed": "Hard work beats talent when talent fails to work hard.",
  "daily_standard": [
    "100% Commitment to Craft",
    "Relentless Consistency Over Comfort",
    "Mastery in High-Pressure Execution",
    "Continuous Evolution Every Single Day"
  ]
}`
  }
];
