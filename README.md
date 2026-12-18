# Minhal Butt — 3D Portfolio (React + Vite + Three.js + Tailwind CSS)

Production-ready interactive 3D portfolio built with **React**, **Vite**, **Three.js** (`@react-three/fiber` + `@react-three/drei`), **Framer Motion**, and **Tailwind CSS**.

## Project Structure

- `src/data/portfolio.js` — **Single source of truth** for profile, links, services, skills, projects, experience, education, certificates, and testimonials.
- `src/components/HeroScene3D.jsx` — Interactive 3D neural/geometric centerpiece with stars, floating nodes, orbit controls, and graceful fallback.
- `src/components/Projects.jsx` & `ProjectModal.jsx` — Filterable cards opening a detail modal with image gallery, embedded video player, architecture, tech stack, and repo links.
- `public/assets/images/` — Project screenshots copied from your uploads (`triageiq-command.jpg`, `triageiq-network.jpg`, `apex-showroom-3d.jpg`, `apex-daily-desk.jpg`, `studymate-dashboard.png`).
- `public/assets/videos/` — Extracted demo recordings (`demo-2026-12-12.mp4`, `demo-2026-12-16.mp4`).
- `public/assets/Minhal_Butt_CV.pdf` — Starter downloadable PDF (replace with your dedicated `resume.pdf` anytime).

---

## ⚠️ Important Before Running & Deploying

1. **Install Node.js LTS (not currently installed on this PC):**
   - Download from `https://nodejs.org/` (or run `winget install OpenJS.NodeJS.LTS` in PowerShell).
2. **Run locally:**
   ```powershell
   npm install
   npm run dev
   ```
3. **Compress Large Videos Before Pushing to GitHub / Vercel:**
   - `demo-2026-12-12.mp4` is **158.7 MB** and `demo-2026-12-16.mp4` is **193.8 MB**.
   - GitHub blocks single files over **100 MB** (`git push` will fail unless compressed or excluded).
   - Either compress both MP4s under ~25 MB using HandBrake / `ffmpeg` (`ffmpeg -i input.mp4 -vcodec libx264 -crf 28 -vf scale=1280:-2 output.mp4`), **or** upload them to YouTube (Unlisted) and set `type: 'embed'` with the YouTube embed URL in `src/data/portfolio.js`.
   - Also check `src/data/portfolio.js` to confirm `demo-2026-12-16.mp4` vs `demo-2026-12-12.mp4` are assigned to the right project (`TriageIQ 3D` vs `Apex Auto Imports`).
4. **Customize in `src/data/portfolio.js`:**
   - Drop your headshot into `public/assets/images/profile.jpg` and set `photo: '/assets/images/profile.jpg'`.
   - Add individual GitHub repo URLs (`https://github.com/minhalbutt16/<repo-name>`) once you upload your code.
   - Add your Formspree endpoint (`formspreeEndpoint`) if you want instant form submission without opening an email app.

---

## Deploy to Vercel (Recommended)

1. Push this project (with compressed videos or YouTube embeds) to a GitHub repository under `https://github.com/minhalbutt16`.
2. Sign in to `https://vercel.com` with GitHub -> **Add New Project** -> import the repo -> click **Deploy** (`vercel.json` is already configured).
