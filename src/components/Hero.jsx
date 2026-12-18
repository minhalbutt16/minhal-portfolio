import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin, Terminal } from 'lucide-react';
import HeroScene3D from './HeroScene3D';
import { profile, socials } from '../data/portfolio';

export default function Hero() {
  const github = socials.find((s) => s.icon === 'github');

  return (
    <section id="hero" className="relative min-h-[88vh] overflow-hidden border-b border-slate-800/70">
      {/* Interactive 3D Three.js Canvas */}
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      {/* Subtle gradient readability overlay on left */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/30" />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl items-center px-4 py-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {profile.availability}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-2 block text-2xl font-bold sm:text-3xl lg:text-4xl neon-gradient-text">
              {profile.title}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              Explore My Builds
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-sky-400/50 hover:bg-slate-800/80"
            >
              Start a Project / Hire Me
            </a>
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Terminal className="h-4 w-4 text-sky-400" />
                {github.handle}
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-sky-400" />
              {profile.location}
            </span>
            <span className="text-slate-600">•</span>
            <span>Drag the 3D scene to orbit</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
