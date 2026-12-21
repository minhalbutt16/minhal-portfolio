import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { problemsOwned } from '../data/portfolio';

export default function ProblemsOwned() {
  const [activeId, setActiveId] = useState(problemsOwned[0].id);
  const [showDetails, setShowDetails] = useState(true);

  const current = problemsOwned.find((p) => p.id === activeId) || problemsOwned[0];

  return (
    <section id="problems" className="border-y border-white/5 bg-[#0e0c0a] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Engineering Breakdown
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Four problems I{' '}
              <span className="font-serif italic font-normal text-amber-300">
                owned end to end.
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-400">
              Production-minded systems across AI triage, multi-currency accounting, adaptive EdTech, and environmental data analytics.
            </p>
          </div>
        </div>

        {/* Selector Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {problemsOwned.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-full border px-4 py-2 font-mono text-xs transition ${
                item.id === activeId
                  ? 'border-amber-400/60 bg-amber-500 text-stone-950 font-bold'
                  : 'border-white/10 bg-white/[0.03] text-stone-300 hover:border-amber-400/40 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Main Problem Card matching reference layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="studio-panel grid gap-6 rounded-3xl p-4 sm:gap-8 sm:p-8 lg:grid-cols-12"
          >
            {/* Left Side: Headline, Verified Metrics, Stack */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                  {current.tag}
                </span>
                <h3 className="mt-2 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {current.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  {current.summary}
                </p>

                {/* Verified Stat Callouts */}
                <div className="mt-6 flex flex-wrap gap-8 border-y border-white/10 py-5">
                  {current.stats.map((st) => (
                    <div key={st.label}>
                      <p className="font-serif text-3xl text-amber-300 sm:text-4xl">{st.value}</p>
                      <p className="mt-1 font-mono text-[11px] text-stone-400">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-stone-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowDetails((v) => !v)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-300 hover:text-amber-200"
                >
                  {showDetails ? (
                    <>
                      Hide the details <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      See the details <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Side: System Flow Steps */}
            {showDetails && (
              <div className="min-w-0 space-y-3 lg:col-span-6">
                {current.steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-black/40 p-4 transition hover:border-amber-400/35"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-[11px] font-bold text-amber-300">
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                        {step.title}
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-400">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
