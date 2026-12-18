import React from 'react';
import { Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile, socials } from '../data/portfolio';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-bold text-white">{profile.name}</p>
          <p className="text-xs text-slate-400">
            {profile.title} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {socials.map((s) => {
            const Icon = iconMap[s.icon] || Mail;
            return (
              <a
                key={s.name}
                href={s.url}
                target={s.url.startsWith('http') ? '_blank' : undefined}
                rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.name}
                className="rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500/15 border border-sky-400/40 px-4 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
          >
            <Download className="h-4 w-4" />
            {profile.cvLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
