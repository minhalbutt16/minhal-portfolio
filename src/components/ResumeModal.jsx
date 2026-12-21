import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-studiocard shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-amber-400" />
            <span className="font-mono text-xs text-stone-200 sm:text-sm">
              {profile.name} — CV / Profile.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-200 hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              New Tab
            </a>
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-stone-950 hover:bg-amber-400"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 p-1.5 text-stone-300 hover:bg-white/10 hover:text-white"
              aria-label="Close resume preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col bg-stone-950">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-amber-500/10 px-4 py-2 text-xs text-amber-200 sm:hidden">
            <span>Mobile browser? Tap New Tab or Download PDF.</span>
          </div>
          <iframe
            src={profile.cvUrl}
            title={`${profile.name} CV Preview`}
            className="h-full w-full flex-1 border-0"
          />
        </div>
      </motion.div>
    </div>
  );
}
