import React, { Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Gamepad2, Code2, Sparkles, ArrowRight } from 'lucide-react';
import HeroScene3D from './HeroScene3D';
import MonitorMiniGame from './MonitorMiniGame';
import { profile, heroTechDots } from '../data/portfolio';

function usePakistanClock() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(now);
        setTimeStr(`${formatted} PKT`);
      } catch {
        setTimeStr('PKT');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}

const codeSnippets = {
  triage: {
    filename: 'triage_router.py',
    lines: [
      'from fastapi import FastAPI',
      'from sklearn.ensemble import RandomForestClassifier',
      'import gemini_vision',
      '',
      'app = FastAPI(title="TriageIQ 3D Engine")',
      '',
      '@app.post("/api/triage/route")',
      'async def route_patient(vitals: dict, scan_b64: str):',
      '    vision_ctx = await gemini_vision.analyze(scan_b64)',
      '    core = rf_model.predict_core(vitals, vision_ctx)',
      '    return {"assigned_unit": core, "qr_sync": True}',
    ],
  },
  apex: {
    filename: 'fx_ledger.py',
    lines: [
      'def post_vehicle_import(db, jpy_cost, fx_rate):',
      '    pkr_landed = round(jpy_cost * fx_rate, 2)',
      '    with db.transaction():',
      '        db.debit("Vehicle_Inventory", pkr_landed)',
      '        db.credit("Accounts_Payable_FX", pkr_landed)',
      '    assert db.trial_balance_zero()',
      '    return {"status": "balanced", "pkr": pkr_landed}',
    ],
  },
};

export default function Hero({ onOpenSkillsBook, onOpenResume }) {
  const pktTime = usePakistanClock();
  const [monitorMode, setMonitorMode] = useState('code'); // 'code' | 'game'
  const [activeSnippet, setActiveSnippet] = useState('triage');

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/5 bg-studio warm-lamp-glow"
    >
      {/* Subtle 3D particle depth behind the studio desk */}
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="min-w-0 lg:col-span-6"
        >
          {/* Status bar matching reference */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-stone-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="font-medium text-emerald-300">{profile.availability}</span>
            <span className="text-stone-600">·</span>
            <span>{profile.location}</span>
            {pktTime && (
              <>
                <span className="text-stone-600">·</span>
                <span className="font-mono text-stone-400">{pktTime}</span>
              </>
            )}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="font-serif italic font-normal text-amber-300">
              {profile.firstName}.
            </span>
          </h1>

          <p className="mt-4 text-xl font-semibold leading-snug text-stone-200 sm:text-2xl">
            {profile.heroHeadlineLead}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-400 sm:text-base">
            {profile.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              See my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-stone-100 transition hover:border-amber-400/50 hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-amber-400" />
              Open my resume
            </button>
          </div>

          {/* Tech dot strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5">
            {heroTechDots.map((tech) => (
              <span key={tech.name} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-300">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: tech.color }}
                />
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Interactive Studio Desk Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative min-w-0 lg:col-span-6"
        >
          {/* Warm Studio Desk Card */}
          <div className="relative rounded-3xl border border-amber-500/20 bg-gradient-to-b from-[#1a1511] via-[#120f0c] to-[#0d0b09] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:p-6">
            {/* Simulated Warm Desk Lamp Glow */}
            <div className="pointer-events-none absolute -top-10 left-8 h-48 w-48 rounded-full bg-amber-500/20 blur-3xl" />

            {/* Top Desk Bar: Lamp indicator + Interactive sticky notes */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_12px_#f59e0b]" />
                <span className="truncate font-mono text-[11px] text-amber-200/80">
                  Interactive Studio Desk
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMonitorMode((m) => (m === 'game' ? 'code' : 'game'))}
                  className="-rotate-2 rounded-md bg-amber-300 px-2.5 py-0.5 font-hand text-sm font-bold text-stone-900 shadow-md transition hover:rotate-0 hover:scale-105"
                  title="Play retro mini-game inside the monitor"
                >
                  {monitorMode === 'game' ? 'Show Code' : 'Play Game!'}
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="rotate-2 rounded-md bg-sky-200 px-2.5 py-0.5 font-hand text-sm font-bold text-stone-900 shadow-md transition hover:rotate-0 hover:scale-105"
                  title="Open Resume PDF"
                >
                  Resume.pdf
                </button>
              </div>
            </div>

            {/* Desk Monitor */}
            <div className="relative rounded-2xl border-2 border-stone-700/80 bg-[#0b0f19] p-1.5 shadow-2xl">
              {/* Monitor Screen */}
              <div className="h-[245px] overflow-hidden rounded-xl border border-white/10 bg-[#0c111d] sm:h-[270px]">
                {monitorMode === 'game' ? (
                  <MonitorMiniGame onExit={() => setMonitorMode('code')} />
                ) : (
                  <div className="flex h-full flex-col">
                    {/* Editor Tabs */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-2.5 py-2 sm:px-3">
                      <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveSnippet('triage')}
                          className={`rounded px-2 py-0.5 font-mono text-[10px] sm:text-[11px] transition ${
                            activeSnippet === 'triage'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'text-stone-400 hover:text-stone-200'
                          }`}
                        >
                          triage_router.py
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveSnippet('apex')}
                          className={`rounded px-2 py-0.5 font-mono text-[10px] sm:text-[11px] transition ${
                            activeSnippet === 'apex'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'text-stone-400 hover:text-stone-200'
                          }`}
                        >
                          fx_ledger.py
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMonitorMode('game')}
                        className="inline-flex shrink-0 items-center gap-1 rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-amber-300 hover:bg-white/10"
                      >
                        <Gamepad2 className="h-3 w-3" />
                        Mini-Game
                      </button>
                    </div>

                    {/* Code View */}
                    <div className="dark-scroll flex-1 overflow-auto p-3 font-mono text-[10.5px] leading-relaxed text-stone-200 sm:p-3.5 sm:text-[11.5px]">
                      {codeSnippets[activeSnippet].lines.map((line, i) => (
                        <div key={i} className="flex gap-2.5 sm:gap-3">
                          <span className="w-4 shrink-0 select-none text-right text-stone-600">{i + 1}</span>
                          <span className="whitespace-pre text-amber-100/90">{line || ' '}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Monitor Stand */}
            <div className="mx-auto h-4 w-16 bg-gradient-to-b from-stone-700 to-stone-800" />
            <div className="mx-auto h-1.5 w-32 rounded-full bg-stone-700/80" />

            {/* Desk Surface Row: Keyboard + Clickable Burgundy Skills Book */}
            <div className="mt-5 grid grid-cols-1 items-stretch gap-3 border-t border-amber-500/15 pt-4 sm:grid-cols-12 sm:items-end">
              {/* Desk Action Shortcuts */}
              <div className="min-w-0 space-y-2 sm:col-span-7">
                <div className="rounded-xl border border-white/10 bg-black/35 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Desk Quick Actions
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setMonitorMode((m) => (m === 'code' ? 'game' : 'code'))}
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-stone-200 hover:border-amber-400/50"
                    >
                      {monitorMode === 'code' ? (
                        <>
                          <Gamepad2 className="h-3 w-3 text-amber-400" /> Play Monitor Game
                        </>
                      ) : (
                        <>
                          <Code2 className="h-3 w-3 text-sky-400" /> View Python Code
                        </>
                      )}
                    </button>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-stone-200 hover:border-amber-400/50"
                    >
                      <Sparkles className="h-3 w-3 text-emerald-400" /> 5 Projects
                    </a>
                  </div>
                </div>
              </div>

              {/* Clickable 3D Burgundy Skills Book */}
              <button
                type="button"
                onClick={onOpenSkillsBook}
                className="group flex flex-col justify-between rounded-r-xl rounded-l border-l-[8px] border-l-[#3d0d18] border border-amber-200/20 bg-gradient-to-br from-[#7b1e34] to-[#470e1b] p-3 text-left shadow-xl transition hover:-translate-y-1 hover:shadow-amber-500/15 sm:col-span-5"
              >
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-200/75">
                  Click to flip
                </span>
                <div className="my-1.5">
                  <p className="font-serif text-xl italic text-amber-50">Skills</p>
                  <p className="font-hand text-sm text-amber-200/80">By {profile.name}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-300 group-hover:translate-x-0.5 transition">
                  <BookOpen className="h-3 w-3" /> Open Book &rarr;
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
