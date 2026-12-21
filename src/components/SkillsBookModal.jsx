import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { profile, skills } from '../data/portfolio';

export default function SkillsBookModal({ onClose }) {
  const [page, setPage] = useState(0);
  // 0 = closed burgundy cover, 1 = Contents + AI/ML, 2 = Backend + Databases
  const maxPage = 2;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setPage((p) => Math.min(maxPage, p + 1));
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(0, p - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Skills Book"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl"
      >
        {/* Top Controls */}
        <div className="mb-4 flex items-center justify-between text-stone-300">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
            <BookOpen className="h-4 w-4" />
            <span>Interactive Field Manual · Page {page} / {maxPage}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 bg-studiocard p-2 text-stone-300 hover:bg-white/10 hover:text-white"
            aria-label="Close Skills Book"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Book Container */}
        <div className="perspective-1500 mx-auto">
          {page === 0 ? (
            /* Closed Burgundy Leather Book Cover */
            <motion.div
              key="cover"
              initial={{ rotateY: -20, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.45 }}
              onClick={() => setPage(1)}
              className="mx-auto flex h-[360px] w-full max-w-[320px] cursor-pointer flex-col justify-between rounded-r-2xl rounded-l-md border-l-[12px] border-l-[#3d0d18] border border-amber-200/20 bg-gradient-to-br from-[#7b1e34] via-[#5d1526] to-[#3f0c18] p-6 text-center shadow-[0_25px_60px_rgba(0,0,0,0.75)] transition hover:scale-[1.02] sm:h-[430px] sm:max-w-[340px] sm:p-8"
            >
              <div className="border-b border-amber-200/20 pb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-amber-200/75">
                {profile.title}
              </div>

              <div className="space-y-2">
                <p className="font-hand text-3xl text-amber-200/90">{profile.name}</p>
                <h3 className="font-serif text-5xl italic tracking-tight text-amber-50">
                  Skills
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/70">
                  AI / ML · Python · SQL
                </p>
              </div>

              <div className="space-y-2">
                <div className="mx-auto h-px w-16 bg-amber-200/30" />
                <p className="font-mono text-[11px] text-amber-100/80">
                  Click cover to open &rarr;
                </p>
              </div>
            </motion.div>
          ) : (
            /* Open Two-Page Cream Paper Spread */
            <motion.div
              key={`spread-${page}`}
              initial={{ rotateY: 16, opacity: 0.6 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="grid max-h-[68vh] min-h-[360px] overflow-y-auto rounded-xl border-4 border-[#5d1526] bg-[#f7f2e7] text-stone-900 shadow-[0_25px_65px_rgba(0,0,0,0.75)] sm:min-h-[430px] sm:grid-cols-2"
            >
              {/* Left Page */}
              <div className="border-b border-stone-300/80 p-6 sm:border-b-0 sm:border-r sm:p-7">
                {page === 1 ? (
                  <>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-800">
                      01 · Contents
                    </p>
                    <h3 className="mt-1 font-serif text-3xl text-stone-900">
                      Engineering Stack
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">
                      Tools and architectures used across live Streamlit apps, FastAPI inference services, and SQLite/MySQL client systems.
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-stone-300 pt-4 text-xs font-medium text-stone-800">
                      {skills.map((grp, idx) => (
                        <li key={grp.category} className="flex items-center justify-between">
                          <span>0{idx + 1}. {grp.category}</span>
                          <span className="font-mono text-[11px] text-amber-800">
                            {grp.items.length} tools
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 rounded-lg bg-stone-200/70 p-3 font-mono text-[11px] text-stone-700">
                      Flagship: TriageIQ 3D · Apex Auto Imports · StudyMate AI · AQI EDA
                    </div>
                  </>
                ) : (
                  <>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-800">
                      02 · {skills[1].category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-stone-900">
                      APIs, Apps &amp; Security
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {skills[1].items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-stone-300 bg-white px-2.5 py-1 font-mono text-xs font-medium text-stone-800 shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-5 text-xs leading-relaxed text-stone-600">
                      Focus on modular REST services, Role-Based Access Control (RBAC), and installable Progressive Web Apps (PWA).
                    </p>
                  </>
                )}
              </div>

              {/* Right Page */}
              <div className="bg-[#f2ebdc] p-6 sm:p-7">
                {page === 1 ? (
                  <>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-800">
                      01 · {skills[0].category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-stone-900">
                      ML, Vision &amp; LLMs
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {skills[0].items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-amber-900/20 bg-white px-2.5 py-1 font-mono text-xs font-medium text-stone-800 shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-5 text-xs leading-relaxed text-stone-600">
                      Applied across RandomForest severity routing, Gemini Vision AI workflows, Claude study tutoring, and Pandas/NumPy data pipelines.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-sky-900">
                      03 · {skills[2].category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-stone-900">
                      Data &amp; Core CS
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {skills[2].items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-stone-300 bg-white px-2.5 py-1 font-mono text-xs font-medium text-stone-800 shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-5 text-xs leading-relaxed text-stone-600">
                      Backed by BS CS&amp;IT coursework at University of Narowal and real double-entry ledger schema design.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Bottom Pagination */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-studiocard px-4 py-2 text-xs font-semibold text-stone-200 transition hover:border-amber-400/40 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous Page
          </button>
          <button
            type="button"
            disabled={page === maxPage}
            onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 transition hover:bg-amber-400 disabled:opacity-40"
          >
            Next Page
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
