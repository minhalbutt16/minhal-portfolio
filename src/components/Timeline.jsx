import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Quote } from 'lucide-react';
import { experience, education, certificates, testimonials } from '../data/portfolio';

export default function Timeline() {
  return (
    <section id="timeline" className="border-t border-slate-800/70 bg-slate-950/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Experience, Education &amp; Credentials
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Background &amp; Verified Milestones
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel rounded-2xl p-6"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-sky-400" />
              <h3 className="text-lg font-bold text-white">Experience &amp; Exhibitions</h3>
            </div>
            <div className="space-y-5 border-l border-slate-800 pl-5">
              {experience.map((item) => (
                <div key={`${item.organization}-${item.period}`} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-400 ring-4 ring-obsidian" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-white">{item.role}</h4>
                    <span className="font-mono text-xs text-sky-300">{item.period}</span>
                  </div>
                  <p className="text-xs font-medium text-emerald-400">
                    {item.organization} · {item.location}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education & Certificates */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Education</h3>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.degree} className="rounded-xl border border-slate-800/90 bg-obsidian/50 p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-white">{edu.degree}</h4>
                      <span className="font-mono text-xs text-emerald-300">{edu.period}</span>
                    </div>
                    <p className="text-xs text-sky-300">{edu.institution}</p>
                    <p className="mt-1 text-xs text-slate-400">{edu.details}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-indigo-400" />
                <h3 className="text-lg font-bold text-white">Certificates &amp; Programs</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {certificates.map((cert) => (
                  <div key={cert.title} className="rounded-xl border border-slate-800 bg-obsidian/60 p-3.5">
                    <p className="text-xs font-semibold text-white">{cert.title}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{cert.issuer}</p>
                    <p className="mt-1 font-mono text-[10px] text-sky-400">{cert.year}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Testimonials (automatically renders when populated in portfolio.js) */}
        {testimonials.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
              <Quote className="h-5 w-5 text-sky-400" />
              Client &amp; Mentor Testimonials
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.map((t) => (
                <blockquote key={t.author} className="glass-panel rounded-2xl p-5">
                  <p className="text-sm italic text-slate-300">“{t.quote}”</p>
                  <footer className="mt-3 text-xs font-semibold text-sky-300">
                    {t.author} · {t.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
