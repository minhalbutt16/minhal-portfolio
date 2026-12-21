import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { journeyNodes, experience, education, certificates } from '../data/portfolio';

export default function Timeline() {
  const [selectedIdx, setSelectedIdx] = useState(journeyNodes.length - 1);
  const activeNode = journeyNodes[selectedIdx];

  return (
    <section id="timeline" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      {/* Interactive Curved Journey Section matching 00:25 of video */}
      <div className="mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
          The Journey
        </p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          From CS foundations{' '}
          <span className="font-serif italic font-normal text-amber-300">
            to AI systems.
          </span>
        </h2>

        <div className="mt-8 studio-panel overflow-hidden rounded-3xl p-4 sm:p-8">
          {/* Mobile Milestone Selector */}
          <div className="mb-4 grid grid-cols-2 gap-2 sm:hidden">
            {journeyNodes.map((node, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={node.year}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`rounded-xl border px-3 py-2 text-left font-mono text-xs transition ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500 font-bold text-stone-950'
                      : 'border-white/10 bg-black/35 text-stone-300'
                  }`}
                >
                  {node.year}
                </button>
              );
            })}
          </div>

          {/* Interactive Wave Curve (Tablet & Desktop) */}
          <div className="relative hidden h-56 w-full select-none sm:block">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="amberWave" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#78350f" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fde68a" />
                </linearGradient>
              </defs>
              <path
                d="M 4 78 C 22 72, 26 32, 38 36 C 50 40, 54 66, 66 62 C 78 58, 82 28, 94 24"
                fill="none"
                stroke="url(#amberWave)"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>

            {journeyNodes.map((node, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={node.year}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 text-left focus:outline-none"
                >
                  <span
                    className={`block h-4 w-4 rounded-full border-2 transition ${
                      isSelected
                        ? 'scale-125 border-amber-200 bg-amber-400 shadow-[0_0_18px_#f59e0b]'
                        : 'border-amber-400/60 bg-studio group-hover:scale-110 group-hover:bg-amber-400'
                    }`}
                  />
                  <span
                    className={`mt-2 block whitespace-nowrap font-mono text-[11px] font-bold transition ${
                      isSelected ? 'text-amber-300' : 'text-stone-400 group-hover:text-stone-200'
                    }`}
                  >
                    {node.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Callout */}
          <motion.div
            key={activeNode.year}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-2xl border border-amber-400/20 bg-black/40 p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-white sm:text-xl">{activeNode.title}</h3>
              <span className="font-mono text-xs text-amber-300">{activeNode.subtitle}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">{activeNode.detail}</p>
          </motion.div>
        </div>
      </div>

      {/* Detailed Experience, Education & Certificates Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="studio-panel min-w-0 rounded-2xl p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">Experience &amp; Exhibitions</h3>
          </div>
          <div className="space-y-5 border-l border-white/10 pl-5">
            {experience.map((item) => (
              <div key={`${item.organization}-${item.period}`} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-4 ring-studio" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-semibold text-white">{item.role}</h4>
                  <span className="font-mono text-xs text-amber-300">{item.period}</span>
                </div>
                <p className="text-xs font-medium text-emerald-400">
                  {item.organization} · {item.location}
                </p>
                {item.bullets ? (
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-stone-300">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-amber-400">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5 text-sm text-stone-400">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 space-y-6">
          <div className="studio-panel min-w-0 rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-white">Education</h3>
            </div>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.degree} className="rounded-xl border border-white/10 bg-black/35 p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-white">{edu.degree}</h4>
                    <span className="font-mono text-xs text-emerald-300">{edu.period}</span>
                  </div>
                  <p className="text-xs text-amber-300">{edu.institution}</p>
                  <p className="mt-1 text-xs text-stone-400">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="studio-panel min-w-0 rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Certificates &amp; Programs</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {certificates.map((cert) => (
                <div key={cert.title} className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <p className="text-xs font-semibold text-white">{cert.title}</p>
                  <p className="mt-1 text-[11px] text-stone-400">{cert.issuer}</p>
                  <p className="mt-1 font-mono text-[10px] text-amber-300">{cert.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
