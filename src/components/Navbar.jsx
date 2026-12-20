import React, { useState } from 'react';
import { Menu, X, BookOpen, FileText } from 'lucide-react';
import { profile } from '../data/portfolio';

const navItems = [
  { label: 'Builds', href: '#projects' },
  { label: 'Problems', href: '#problems' },
  { label: 'Journey', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenSkillsBook, onOpenResume }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-studio/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <a href="#hero" className="font-hand text-2xl font-bold tracking-wide text-stone-100 hover:text-amber-300 transition">
            {profile.name}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-amber-500 px-3 py-0.5 text-xs font-bold text-stone-950 shadow-sm shadow-amber-500/30 transition hover:bg-amber-400"
          >
            Hire
          </a>
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-400 transition hover:text-stone-100"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenSkillsBook}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-200 transition hover:border-amber-400/40 hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-400" />
            Skills Book
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/10 p-2 text-stone-300 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-studio/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-stone-200 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-1 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenSkillsBook();
                }}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-stone-200"
              >
                Skills Book
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenResume();
                }}
                className="rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-stone-950"
              >
                Open Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
