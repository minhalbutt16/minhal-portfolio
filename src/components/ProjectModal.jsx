import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ChevronLeft, ChevronRight, PlayCircle, Cpu } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [project]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const images = project.images || [];
  const videos = project.videos || [];

  const nextImage = () => setActiveImg((prev) => (prev + 1) % images.length);
  const prevImage = () => setActiveImg((prev) => (prev - 1 + images.length) % images.length);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="dark-scroll relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-studiocard shadow-2xl"
        >
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-studiocard/95 px-4 py-3.5 backdrop-blur sm:px-6 sm:py-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-amber-400">
                {project.category}
              </span>
              <h3 id="modal-title" className="text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="text-xs text-stone-400 sm:text-sm">{project.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 p-2 text-stone-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
            {images.length > 0 && (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                  <img
                    src={images[activeImg].src}
                    alt={images[activeImg].caption || project.title}
                    className="max-h-[420px] w-full object-contain"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-2 text-white hover:bg-black"
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-2 text-white hover:bg-black"
                        aria-label="Next screenshot"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {images[activeImg].caption && (
                  <p className="text-center font-mono text-xs text-stone-400">
                    {images[activeImg].caption}
                  </p>
                )}

                {images.length > 1 && (
                  <div className="flex gap-2.5 overflow-x-auto pb-1">
                    {images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImg(i)}
                        className={`h-16 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                          i === activeImg ? 'border-amber-400' : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img.src} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {videos.length > 0 && (
              <div className="space-y-3">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <PlayCircle className="h-4 w-4 text-emerald-400" />
                  Walkthrough Demo Video
                </h4>
                {videos.map((vid) => (
                  <div key={vid.src} className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    {vid.type === 'embed' ? (
                      <iframe
                        src={vid.src}
                        title={vid.title}
                        className="aspect-video w-full"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        className="max-h-[420px] w-full"
                        src={vid.src}
                      >
                        Your browser does not support embedded MP4 playback.
                      </video>
                    )}
                    <div className="border-t border-white/10 bg-black/80 px-4 py-2 font-mono text-xs text-stone-400">
                      {vid.title}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                <p className="font-mono text-xs uppercase text-amber-400">My Role</p>
                <p className="mt-1 text-sm font-medium text-white">{project.role}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                <p className="font-mono text-xs uppercase text-emerald-400">Architecture</p>
                <p className="mt-1 font-mono text-xs leading-relaxed text-stone-200">
                  {project.architecture}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Project Overview</h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">{project.longDescription}</p>
            </div>

            <div>
              <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                <Cpu className="h-4 w-4 text-amber-400" />
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-stone-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-amber-400"
                  >
                    <Github className="h-4 w-4" />
                    GitHub ({project.githubStatus || 'View Repo'})
                  </a>
                ) : (
                  <span className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-stone-400">
                    {project.githubStatus}
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-stone-950 transition hover:bg-amber-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live App
                  </a>
                )}
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="text-xs font-semibold text-amber-400 hover:underline"
              >
                Request walkthrough or similar build &rarr;
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
