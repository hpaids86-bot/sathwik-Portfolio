# Sathwik Narayanan — Luxury Editorial × AI Engineering Portfolio

A production-ready personal portfolio website for **Sathwik Narayanan**, a B.Tech Artificial Intelligence and Data Science student specializing in machine learning, data analytics, and AIOps systems.

Designed with a **Luxury Editorial × AI Engineering** aesthetic, pairing warm ivory (`#F4F1EA`), deep forest green (`#10251D`), terracotta copper (`#C46A3A`), and warm champagne (`#D9C7A5`) with asymmetric typography and interactive technical visualizers.

---

## ✦ Key Highlights & Architecture

- **Creative Direction**: Warm luxury editorial typography paired with technical AI engineering blueprints and schematic telemetry.
- **Strict Content Truth**: 100% based on verified academic credentials, internships, research, and patent information.
- **Flagship Project Visualizers**:
  - **DENOISE**: Real-time AIOps alert deduplication simulation across regex scrubbing, vector cosine similarity, and LLM root cause analysis.
  - **IBPFM (Spark-athon 2nd Prize)**: AI environmental chatbot and civic triage reporting interface.
  - **Power BI Analytics**: Marketing funnel attribution and sales velocity analytics suite.
- **Interactive System Map**: Dynamic node graph showcasing verified technical inventory centered around Sathwik's core stack.
- **Career Progression Axis**: Visualizing the evolution from hardware diagnostics at Spire Computers to data analytics at Nandha Infotech to AI systems engineering.
- **Prestigious Honors**: Prominently featuring the AI Macroeconomic Budget Allocation Patent, IEEE Conference presentation, and Smart India Hackathon (SIH 2025).

---

## 🛠 Tech Stack

- **Framework**: React 19 + Vite 6
- **Styling**: Tailwind CSS v4 + Custom Theme Design Tokens & Typography
- **Typography**: Playfair Display, Cormorant Garamond, DM Sans, JetBrains Mono
- **Motion & Interactions**: Framer Motion
- **Icons**: Lucide React
- **SEO & Social Metadata**: OpenGraph, Twitter Cards, Semantic HTML5, SVG Favicon

---

## 📂 Project Structure

```text
sathwik-portfolio/
├── public/
│   ├── favicon.svg          # Custom SN geometric favicon
│   └── resume.pdf           # Place your PDF resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Minimal navigation bar + fullscreen mobile drawer
│   │   ├── Hero.jsx         # Editorial hero with typography & CTA buttons
│   │   ├── HeroVisual.jsx   # Abstract AI blueprint schematic
│   │   ├── Intro.jsx        # Editorial statement & 3 core pillars
│   │   ├── Stats.jsx        # Horizontal metrics (CGPA, Projects, Internships)
│   │   ├── About.jsx        # Asymmetric narrative & core ethos
│   │   ├── Skills.jsx       # Typography skill wall
│   │   ├── SkillMap.jsx     # Interactive SVG system map
│   │   ├── Projects.jsx     # Selected work showcase
│   │   ├── ProjectDenoise.jsx  # Interactive AIOps pipeline
│   │   ├── ProjectIBPFM.jsx    # Environmental chatbot & civic telemetry
│   │   ├── ProjectDataViz.jsx  # Power BI dashboard visualizer
│   │   ├── Experience.jsx   # Vertical timeline & progression stepper
│   │   ├── Recognition.jsx  # Patent, IEEE paper & SIH 2025
│   │   ├── Certifications.jsx # NPTEL & Infosys accreditations
│   │   ├── Education.jsx    # 2023 START —— 2027 EXPECTED timeline
│   │   ├── DataFlow.jsx     # 5-step data intelligence lifecycle
│   │   ├── Contact.jsx      # Direct channels & mailto form
│   │   ├── Footer.jsx       # Editorial footer & colophon
│   │   ├── CustomCursor.jsx # Desktop subtle copper cursor
│   │   └── SectionHeading.jsx # Reusable editorial header
│   ├── data/
│   │   └── portfolioData.js # Single source of truth for portfolio data
│   ├── App.jsx              # Main page assembly
│   ├── index.css            # Custom CSS tokens & typography
│   └── main.jsx             # React DOM root entry
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 📄 Resume Configuration

To update or attach your resume:
1. Copy your compiled PDF resume file.
2. Place it in the `public/` directory with the filename `resume.pdf`:
   ```bash
   public/resume.pdf
   ```
3. The **DOWNLOAD RESUME** button in the hero section points directly to `/resume.pdf`.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deployment Guides

### Deploying to Vercel (Recommended)
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Create Sathwik Narayanan portfolio"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPOSITORY_URL
   git push -u origin main
   ```
2. Log into [Vercel](https://vercel.com).
3. Click **Add New...** → **Project** → **Import** your repository.
4. Framework Preset: `Vite`.
5. Build Command: `npm run build`.
6. Output Directory: `dist`.
7. Click **Deploy**.

### Deploying to Netlify
- Build command: `npm run build`
- Publish directory: `dist`

### Deploying to Cloudflare Pages
- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

---

## 📜 License & Copyright
© 2026 Sathwik Narayanan. All rights reserved.
