<div align="center">

  # 🌌 Ansh Jaiswal — Developer Portfolio

  **Full-Stack Builder • AI / ML Learner • Interactive Cosmic Portfolio**

  [![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://my-portfolio-seven-murex-99.vercel.app/)
  [![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/anshjaiswal2911-tech)
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ansh-jaiswal-4bb5243a2/)
  [![LeetCode](https://img.shields.io/badge/LeetCode-Live_Sync-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/anshjaiswal2911/)
  [![X / Twitter](https://img.shields.io/badge/X-Follow-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/AnshJaiswa62344)

  ---

  <p align="center">
    A production-grade personal engineering portfolio built by <b>Ansh Jaiswal</b> — connecting data, AI/ML workflows, APIs, and interactive interfaces with live-synced LeetCode metrics, a custom circular cosmic cursor, and a Supabase + EmailJS contact pipeline.
  </p>

  [![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
  [![Supabase](https://img.shields.io/badge/Supabase_PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
  [![EmailJS](https://img.shields.io/badge/EmailJS_API-FF6C37?style=flat-square&logo=mailgun&logoColor=white)](https://www.emailjs.com/)

</div>

---

## 🌟 Executive Summary

This portfolio blends **creative frontend engineering**, **applied AI/ML tooling**, and **live developer telemetry**. Rather than relying on static templates, every layer—from the HTML5 Canvas cosmic starfield and zero-lag circular cursor to the live-synced LeetCode GraphQL pipeline and sticky scroll-stacked project cards—is built for **instant initial load** (no blocking splash popup), smooth 60/120fps motion, and mobile responsiveness.

---

## ✨ Key Architectural Highlights

### 🎨 1. Dynamic UI & Creative Engineering
- **🎯 Circular Cosmic Precision Cursor**: Zero-lag `requestAnimationFrame` circular inner core, trailing rotating orbital dashed ring, stardust particle trail, and circular click ripples (`CustomUser.jsx`), automatically disabled on touch/reduced-motion devices.
- **🔤 DynaPuff Display Typography**: Styled across headings and body copy using Google Fonts **DynaPuff** (`wdth: 100`) paired with crisp monospace accents for technical metrics.
- **🌌 HTML5 Cosmic Canvas Stars**: Custom particle engine with real-time twinkling, drift, and ambient glow rendered via `requestAnimationFrame`.
- **⌨️ Dynamic Role Typing Engine**: Character-by-character typewriter cycling through `Full-Stack Builder`, `AI / ML Learner`, and `Software Engineer`.
- **♾️ Bidirectional Infinite Skills Marquee**: Scroll-direction-aware infinite marquee showcasing Full-Stack, AI/ML (`Python`, `TypeScript`, `FastAPI`, `scikit-learn`, `Pandas`, `NumPy`, `TensorFlow`, `Gemini AI`), and Cloud/DB tools.
- **🃏 Sticky Scroll-Stacked Project Cards**: Framer Motion `useScroll` and `useTransform` showcase with browser mockup previews and live deployment links.
- **⏱️ Dual-Mode Career Timeline**: Horizontal milestone timeline on desktop and adaptive vertical timeline on mobile (`CodeAlpha`, `Yuva Intern`, `Microsoft MLSA`, `GeeksforGeeks Campus Mantri`).

### 📊 2. Live Auto-Updating LeetCode Integration
- **⚡ Serverless GraphQL Endpoint (`/api/leetcode`)**: Vercel serverless function (`api/leetcode.js`) + Vite dev middleware querying `https://leetcode.com/graphql` for real-time stats of `anshjaiswal2911` with automatic API fallback.
- **🔄 Auto-Sync & Resilient Client Hook**: `useLeetCodeStats` caches the latest stats in `localStorage`, auto-refreshes every **5 minutes** and on tab focus, falls back gracefully to CORS-enabled public LeetCode proxies when statically hosted, and shares live solved counts with both the **LeetCode Showcase** and **About** sections.
- **🗓️ Real 24-Week Activity Heatmap & AC Feed**: Renders actual submission calendar timestamps with per-day tooltips, acceptance rate, Easy/Medium/Hard concentric rings, streak stats, and clickable recent accepted submissions.

### ⚡ 3. Dual-Sync Contact Pipeline & Asset Optimization
- **🗄️ Supabase PostgreSQL + EmailJS**: Validated contact form submissions insert into the `inquiries` PostgreSQL table (protected by RLS) while dispatching formatted EmailJS notifications.
- **🚀 WebP Asset Pipeline**: Artwork and project previews optimized to `.webp` with `loading="lazy"` and `decoding="async"`, alongside an updated downloadable [`Resume.pdf`](public/Resume.pdf).

---

## 📂 Project Architecture

```plaintext
My-Portfolio/
├── api/
│   └── leetcode.js               # Vercel serverless LeetCode GraphQL & fallback endpoint
├── public/
│   ├── Resume.pdf                # Updated downloadable Ansh Jaiswal Resume (PDF)
│   └── case-study.html           # Standalone printable engineering case study
├── src/
│   ├── assets/                   # Optimized WebP artwork & project screenshots
│   ├── components/               # Modular UI & animation components
│   │   ├── CustomUser.jsx        # Circular orbital cursor, stardust trail & click ripples
│   │   ├── Navbar.jsx            # Glassmorphic sticky navigation header
│   │   ├── overlaymenue.jsx      # Fullscreen radial navigation menu
│   │   └── particlebackground.jsx# HTML5 Canvas starfield background
│   ├── hooks/
│   │   └── useLeetCodeStats.js   # Shared auto-polling & focus-revalidating LeetCode hook
│   ├── lib/
│   │   ├── leetcode.js           # GraphQL/REST normalizer, heatmap builder & fallback data
│   │   └── supabase.js           # Supabase PostgreSQL client configuration
│   ├── sections/                 # Portfolio sections
│   │   ├── home.jsx              # Hero section, AI/ML & Full-Stack roles, Resume CTA
│   │   ├── about.jsx             # Bio, live LeetCode badge, education & community roles
│   │   ├── leetcode.jsx          # Live-synced LeetCode metrics, rings, heatmap & AC feed
│   │   ├── skills.jsx            # Infinite directional Full-Stack & AI/ML marquee
│   │   ├── project.jsx           # Sticky stacked project showcase
│   │   ├── experience.jsx        # Interactive career timeline (CodeAlpha, Yuva, MLSA, GfG)
│   │   ├── testimonial.jsx       # Endorsements grid
│   │   ├── contact.jsx           # Supabase + EmailJS contact form
│   │   └── footer.jsx            # Social links & copyright
│   ├── App.jsx                   # Instant-load master application layout
│   ├── index.css                 # Tailwind CSS v4, DynaPuff typography & cursor utilities
│   └── main.jsx                  # React 19 entry point
├── .env.example                  # Environment variables template
├── index.html                    # Root HTML with DynaPuff Google Font & updated title
├── package.json                  # Dependencies & scripts
├── vite.config.js                # Vite config with local /api/leetcode dev middleware
└── README.md                     # Documentation
```

---

## 🚀 Featured Projects on Showcase

| # | Project | Category | Tech Stack | Live Demo | Repository |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **01** | **TRUVA** | Full-Stack GovTech AI | `TypeScript` • `Python AI/CV` • `React` • `Capacitor` • `Supabase` | [Live Demo](https://truva.vercel.app) | [Source Code](https://github.com/anshjaiswal2911-tech/TRUVA-) |
| **02** | **CollabNest** | AI Team Matchmaking | `React.js` • `Tailwind` • `Gemini AI` • `Node.js` • `Vercel` | [Live Demo](https://find-teammates.vercel.app) | [Source Code](https://github.com/anshjaiswal2911-tech/find-teammates) |
| **03** | **GramVoice AI** | Full-Stack Voice AI | `React.js` • `Node.js` • `Express` • `Gemini AI` • `Web Speech API` | [Live Demo](https://gram-voice-ai.vercel.app) | [Source Code](https://github.com/anshjaiswal2911-tech/GramVoice-Ai) |
| **04** | **TaskFlow Pro** | SaaS Productivity Dashboard | `React.js` • `TypeScript` • `Tailwind CSS` • `Lucide Icons` | [Live Demo](https://taskflow-dashboard-kohl.vercel.app) | [Source Code](https://github.com/anshjaiswal2911-tech/taskflow-dashboard) |

---

## 🛠️ Technology Stack Breakdown

| Domain | Tools & Technologies |
| :--- | :--- |
| **Frontend & Typography** | React 19, JavaScript (ESNext), HTML5 Canvas, Google Fonts (`DynaPuff`) |
| **Styling & Motion** | Tailwind CSS v4, Glassmorphism, Framer Motion (`useScroll`, `useTransform`) |
| **Live Data & Serverless** | Vercel Serverless Functions (`/api/leetcode`), LeetCode GraphQL API, Vite Middleware |
| **Database & Messaging** | Supabase PostgreSQL (RLS), EmailJS Browser SDK |
| **Build & Tooling** | Vite 8, ESLint, Node.js, Sharp |
| **Hosting** | Vercel Edge Network |

---

## ⚙️ Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/anshjaiswal2911-tech/My-Portfolio.git
cd My-Portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory:
```env
# EmailJS Configuration
VITE_SERVICE_ID=your_emailjs_service_id
VITE_TEMPLATE_ID=your_emailjs_template_id
VITE_PUBLIC_KEY=your_emailjs_public_key

# Supabase PostgreSQL Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_public_key
```

### 4. Start Development Server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser (note: `/api/leetcode` runs automatically via Vite's local middleware).

---

## 👨‍💻 About the Author

**Ansh Jaiswal** — *B.Tech Computer Engineering Student · Full-Stack Builder & AI/ML Learner*

- 🌐 **Live Portfolio**: [my-portfolio-seven-murex-99.vercel.app](https://my-portfolio-seven-murex-99.vercel.app/)
- 💼 **LinkedIn**: [linkedin.com/in/ansh-jaiswal-4bb5243a2](https://www.linkedin.com/in/ansh-jaiswal-4bb5243a2/)
- 🐙 **GitHub**: [github.com/anshjaiswal2911-tech](https://github.com/anshjaiswal2911-tech)
- 💻 **LeetCode**: [leetcode.com/u/anshjaiswal2911](https://leetcode.com/u/anshjaiswal2911/)
- 🐦 **X (Twitter)**: [@AnshJaiswa62344](https://x.com/AnshJaiswa62344)

---

<div align="center">
  <sub>Designed & Built by <b>Ansh Jaiswal</b> • © 2026 All Rights Reserved</sub>
</div>
