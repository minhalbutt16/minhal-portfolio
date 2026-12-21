import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2, Briefcase, BookOpen } from 'lucide-react';
import { profile, services } from '../data/portfolio';

export default function About({ onOpenSkillsBook }) {
  return (
    <section id="about" className="border-t border-white/5 bg-[#0d0b09] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Identity & Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="studio-panel min-w-0 rounded-2xl p-5 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-4">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="h-20 w-20 shrink-0 rounded-2xl border border-amber-400/40 object-cover object-top"
                />
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/15 font-mono text-2xl font-bold text-amber-300">
                  {profile.initials}
                </div>
              )}
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400">About Me</p>
                <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
                <p className="text-sm text-stone-400">{profile.title}</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-stone-300 sm:text-base">{profile.bio}</p>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-stone-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>{profile.fullLocation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-4 w-4 text-emerald-400" />
                <span>{profile.availabilityDetail}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSkillsBook}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
            >
              <BookOpen className="h-4 w-4" />
              Flip Through My Skills Book &rarr;
            </button>
          </motion.div>

          {/* Services */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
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
                  className="studio-panel rounded-2xl p-5 transition hover:border-amber-400/40"
                >
                  <span className="inline-block rounded-md bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-amber-300">
                    {srv.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{srv.title}</h3>
                  <p className="mt-1.5 text-sm text-stone-400">{srv.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {srv.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-stone-300">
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
      </div>
    </section>
  );
}
