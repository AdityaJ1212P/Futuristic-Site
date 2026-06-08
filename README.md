# Techfest 2026 — Beyond Reality: Engineering the Future

Official website for **Techfest 2026**, Asia's largest science and technology festival hosted by **IIT Bombay**.

🌐 **Live Site:** https://futuristic-site--adityajariwala1.replit.app

---

## Overview

A futuristic, Awwwards-level single-page website built with a deep-space dark theme featuring electric cyan, violet, and silver accents. The site showcases all major festival sections with smooth animations and optional 3D WebGL visuals.

---

## Sections

- **Hero** — Full-screen landing with 3D particle field (WebGL) or CSS starfield fallback
- **About** — Festival stats, history, and milestone timeline
- **Competitions** — Robotics, AI/ML, Coding, Aerospace, Sustainability, Electronics
- **Exhibitions** — Interactive tech showcases and innovation displays
- **Speakers** — Guest lecture lineup
- **Workshops** — Hands-on learning sessions
- **Space Zone** — Animated solar system (3D) and aerospace events
- **AI City** — Artificial intelligence zone highlights
- **Timeline** — Festival schedule
- **Sponsors** — Partner organizations
- **Register** — Registration form with validation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Language | TypeScript |
| 3D Graphics | Three.js, React Three Fiber, Drei |
| Post-processing | @react-three/postprocessing |
| Animations | Framer Motion, GSAP |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Forms | React Hook Form + Zod |
| Package Manager | pnpm |

---

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Install & Run

```bash
# Install dependencies
pnpm install

# Start development server
pnpm --filter @workspace/techfest-2026 run dev
