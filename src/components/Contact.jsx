import React, { useState } from 'react';
import { Mail, Send, Copy, Check, Github, Linkedin, Phone, RotateCw } from 'lucide-react';
import { profile, socials } from '../data/portfolio';

const iconLookup = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'AI/ML Role or Freelance Build',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);

  const linkedin = socials.find((s) => s.icon === 'linkedin');
  const github = socials.find((s) => s.icon === 'github');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    if (profile.formspreeEndpoint) {
      try {
        const res = await fetch(profile.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          setStatus('Message sent successfully! I will reply soon.');
          setForm({ name: '', email: '', subject: 'AI/ML Role or Freelance Build', message: '' });
          setSending(false);
          return;
        }
      } catch {
        // Fallback to mailto
      }
    }

    const subject = encodeURIComponent(`[Portfolio] ${form.subject} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nReply Email: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Opened your email client with a pre-filled inquiry.');
    setSending(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus(`Email: ${profile.email}`);
    }
  };

  return (
    <section id="contact" className="border-t border-white/5 bg-studio py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial "Let's talk." + Quick Links + Form */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                About &amp; Contact
              </p>
              <h2 className="mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Let&apos;s{' '}
                <span className="font-serif italic font-normal text-amber-300">talk.</span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-400">
                Open to remote AI/ML engineering roles, Python/FastAPI backend builds, and custom software projects. Everything above is real work—let&apos;s build something useful together.
              </p>
            </div>

            {/* Direct Info List matching video */}
            <div className="space-y-2.5 border-y border-white/10 py-5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase text-stone-500">Email</span>
                <div className="flex items-center gap-2">
                  <a href={`mailto:${profile.email}`} className="font-medium text-stone-100 hover:text-amber-300">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-amber-300 hover:bg-white/10"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {socials
                .filter((s) => s.icon !== 'mail')
                .map((item) => {
                  const Icon = iconLookup[item.icon] || Mail;
                  return (
                    <div key={item.name} className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase text-stone-500">{item.name}</span>
                      <a
                        href={item.url}
                        target={item.url.startsWith('http') ? '_blank' : undefined}
                        rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 font-medium text-stone-200 hover:text-amber-300"
                      >
                        <Icon className="h-3.5 w-3.5 text-amber-400" />
                        {item.handle}
                      </a>
                    </div>
                  );
                })}
            </div>

            {/* Inquiry Form */}
            <form onSubmit={handleSubmit} className="studio-panel space-y-3.5 rounded-2xl p-5 sm:p-6">
              <h3 className="text-base font-bold text-white">Send a Direct Inquiry</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                <option>AI/ML Role or Freelance Build</option>
                <option>FastAPI / Gemini / Scikit-Learn MVP</option>
                <option>Flask / SQLite Business &amp; Accounting Software</option>
                <option>Interview / Technical Screening</option>
              </select>
              <textarea
                rows={3}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share a brief note about your role, project, or timeline..."
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-400 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {status && <p className="text-xs font-medium text-emerald-400">{status}</p>}
            </form>
          </div>

          {/* Right Column: Polaroid + LinkedIn Sticky Note + 3D Flippable Calling Card */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="studio-panel relative overflow-hidden rounded-3xl p-4 sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber-500/15 blur-3xl" />

              {/* Polaroid + Sticky Note Row */}
              <div className="flex flex-wrap items-center justify-center gap-5 sm:justify-between">
                {/* Polaroid Photo Card */}
                <div className="w-36 -rotate-3 rounded-lg bg-[#f5f0e6] p-2 pb-3 text-stone-900 shadow-2xl transition hover:rotate-0 sm:w-44 sm:p-2.5 sm:pb-4">
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-36 w-full rounded object-cover object-top sm:h-44"
                  />
                  <p className="mt-2 text-center font-hand text-base font-bold text-stone-800 sm:text-lg">
                    {profile.name} · PK
                  </p>
                </div>

                {/* LinkedIn Sticky Note */}
                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-36 rotate-3 rounded-md bg-amber-300 p-3 text-stone-900 shadow-xl transition hover:rotate-0 hover:scale-105 sm:w-44 sm:p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#0a66c2] px-1.5 py-0.5 text-xs font-extrabold text-white">
                        in
                      </span>
                      <span className="font-mono text-[10px] text-stone-700">LinkedIn</span>
                    </div>
                    <p className="mt-3 font-hand text-xl font-bold leading-tight text-stone-900">
                      Say hi on LinkedIn &rarr;
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-stone-700 truncate">
                      /{linkedin.handle}
                    </p>
                  </a>
                )}
              </div>

              {/* 3D Flippable Calling Card matching 00:28 of video */}
              <div className="mt-8">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-stone-400">
                  <span>Interactive Calling Card</span>
                  <button
                    type="button"
                    onClick={() => setCardFlipped((f) => !f)}
                    className="inline-flex items-center gap-1 text-amber-300 hover:underline"
                  >
                    <RotateCw className="h-3 w-3" />
                    Click card to flip
                  </button>
                </div>

                <div
                  onClick={() => setCardFlipped((f) => !f)}
                  className="perspective-1500 cursor-pointer"
                >
                  <div
                    className={`preserve-3d relative min-h-[15.5rem] w-full transition-transform duration-700 sm:h-64 ${
                      cardFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front of Card */}
                    <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-amber-300/30 bg-gradient-to-br from-[#0f172a] via-[#101c33] to-[#090d16] p-4 text-center shadow-2xl sm:p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300/70 sm:tracking-[0.28em]">
                        Narowal · Remote
                      </span>
                      <div>
                        <p className="font-hand text-2xl text-amber-200/90 sm:text-3xl">{profile.name}</p>
                        <h3 className="mt-1 font-serif text-2xl text-white sm:text-4xl">
                          {profile.name}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] text-amber-300 sm:text-xs">
                          {profile.title}
                        </p>
                      </div>
                      <p className="font-mono text-[9px] tracking-wider text-stone-400 sm:text-[10px] sm:tracking-widest">
                        PYTHON · FASTAPI · SCIKIT-LEARN · GEMINI AI · SQL
                      </p>
                    </div>

                    {/* Back of Card */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-amber-300/40 bg-gradient-to-br from-[#161e2e] to-[#0a0f18] p-4 text-left shadow-2xl sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-300">
                          Direct Contact
                        </span>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                          {profile.availability}
                        </span>
                      </div>

                      <div className="space-y-1.5 break-all font-mono text-[11px] text-stone-200 sm:space-y-2 sm:text-xs">
                        <p>Email: {profile.email}</p>
                        <p>Phone: {profile.phone}</p>
                        {github && <p>GitHub: github.com/minhalbutt16</p>}
                        {linkedin && <p>LinkedIn: /in/{linkedin.handle}</p>}
                      </div>

                      <p className="font-mono text-[10px] text-stone-400">
                        Click again to flip back
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
