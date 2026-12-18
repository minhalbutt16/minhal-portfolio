import React, { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { profile } from '../data/portfolio';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-obsidian/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#hero" className="flex items-center gap-2.5 font-bold tracking-tight text-white">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-sky-400 to-emerald-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
          <span>{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-sky-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
          >
            <Download className="h-3.5 w-3.5" />
            CV
          </a>
          <a
            href="#contact"
            className="rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:brightness-110"
          >
            Hire Me
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-slate-800 p-2 text-slate-300 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-obsidian/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800/60"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-sky-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Hire Me / Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
