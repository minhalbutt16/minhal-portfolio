import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Database } from 'lucide-react';
import { skills } from '../data/portfolio';

const iconMap = {
  cyan: Cpu,
  emerald: Server,
  indigo: Database,
};

const accentStyle = {
  cyan: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  emerald: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  indigo: 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300',
};

export default function Skills() {
  return (
    <section id="skills" className="border-y border-slate-800/70 bg-slate-950/60 py-20 grid-backdrop">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Technical Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Core Skills &amp; Engineering Foundations
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Grouped by AI/ML modeling, API serving, and database systems used across shipped projects.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, idx) => {
            const Icon = iconMap[group.accent] || Cpu;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-panel rounded-2xl p-6 transition hover:border-sky-400/40"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className={`rounded-xl border p-2.5 ${accentStyle[group.accent] || accentStyle.cyan}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{group.category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
