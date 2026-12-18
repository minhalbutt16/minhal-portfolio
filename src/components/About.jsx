import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2, Briefcase } from 'lucide-react';
import { profile, services } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Identity & Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <div className="flex items-center gap-4">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top border border-sky-400/40"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-sky-400/40 bg-gradient-to-br from-sky-500/20 to-emerald-500/20 font-mono text-2xl font-bold text-sky-300">
                {profile.initials}
              </div>
            )}
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">About Me</p>
              <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
              <p className="text-sm text-slate-400">{profile.title}</p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">{profile.bio}</p>

          <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-sm text-slate-300">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-sky-400" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-4 w-4 text-emerald-400" />
              <span>{profile.availability}</span>
            </div>
          </div>
        </motion.div>

        {/* Client Services */}
        <div className="lg:col-span-7">
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Services for Clients &amp; Engineering Teams
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              What I Build &amp; Deliver
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-panel rounded-2xl p-5 transition hover:border-sky-400/40"
              >
                <span className="inline-block rounded-md bg-sky-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300">
                  {srv.badge}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">{srv.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{srv.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {srv.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
