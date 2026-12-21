import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Image as ImageIcon, Video, Layers, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectModal from './ProjectModal';

const categories = ['All', 'AI / ML', 'Backend & FinTech'];

export default function Projects() {
  const [activeCat, setActiveCat] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCat === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCat);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
            Selected Projects
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Things I build{' '}
            <span className="font-serif italic font-normal text-amber-300">
              after hours.
            </span>
          </h2>
          <p className="mt-2 text-sm text-stone-400">
            Click any card to inspect screenshots, demo walkthrough videos, architecture, and live apps.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-white/10 bg-studiocard p-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeCat === cat
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project, idx) => {
          const cover = project.images?.[0]?.src;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setSelectedProject(project)}
              className="group studio-panel flex cursor-pointer flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-amber-400/45"
            >
              <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-black/50">
                {cover ? (
                  <img
                    src={cover}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-900 via-studio to-amber-950/25 p-6 text-center">
                    <Layers className="h-8 w-8 text-amber-400/80" />
                    <span className="font-mono text-xs text-stone-400">
                      Client Delivery · Architecture Case Study
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-studio via-transparent to-transparent opacity-85" />

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-amber-400/30 bg-studio/85 px-2.5 py-0.5 font-mono text-[11px] text-amber-200 backdrop-blur"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-300">
                    {project.images?.length > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-studio/85 px-2 py-0.5 font-mono text-[11px]">
                        <ImageIcon className="h-3 w-3 text-amber-400" />
                        {project.images.length}
                      </span>
                    )}
                    {project.videos?.length > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-studio/85 px-2 py-0.5 font-mono text-[11px]">
                        <Video className="h-3 w-3 text-emerald-400" />
                        {project.videos.length}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl font-bold text-white transition group-hover:text-amber-300">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-amber-300/85">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">{project.oneLiner}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-stone-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-4 text-xs sm:flex-row sm:items-center">
                  <span className="min-w-0 truncate text-stone-400">{project.role}</span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-semibold text-stone-200 transition hover:border-amber-400/50 hover:text-amber-300"
                        title="Open GitHub Repository"
                      >
                        <Github className="h-3 w-3" />
                        Repo
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Live App
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1.5 font-semibold text-amber-400 transition group-hover:translate-x-0.5">
                      <Eye className="h-3.5 w-3.5" />
                      Open Details
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
