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
    <footer className="border-t border-white/10 bg-[#080706] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-hand text-2xl font-bold text-white">{profile.name}</p>
          <p className="text-xs text-stone-400">
            {profile.title} · {profile.fullLocation}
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
                className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-stone-300 transition hover:border-amber-400/50 hover:text-amber-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/25"
          >
            <Download className="h-4 w-4" />
            {profile.cvLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
