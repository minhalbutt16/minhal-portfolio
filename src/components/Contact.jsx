import React, { useState } from 'react';
import { Mail, Send, Copy, Check, Github, Linkedin, Phone } from 'lucide-react';
import { profile, socials } from '../data/portfolio';

const iconLookup = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'AI/ML Role or Freelance Build', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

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
        // Fall through to mailto fallback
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
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Contact
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s Build Something Useful
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Reach out for Junior AI/ML Engineer roles (remote or Pakistan-based), Python/FastAPI backend builds, or custom operational systems.
          </p>

          <div className="mt-6 space-y-3">
            {socials.map((item) => {
              const Icon = iconLookup[item.icon] || Mail;
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target={item.url.startsWith('http') ? '_blank' : undefined}
                  rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-panel flex items-center justify-between rounded-xl px-4 py-3 text-sm transition hover:border-sky-400/40"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-sky-400" />
                    <span className="font-medium text-white">{item.name}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-400">{item.handle}</span>
                </a>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h3 className="text-lg font-bold text-white">Send a Direct Inquiry</h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-300">
              Your Name
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe / Hiring Manager"
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </label>
            <label className="block text-xs font-medium text-slate-300">
              Your Email
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </label>
          </div>

          <label className="block text-xs font-medium text-slate-300">
            Inquiry Type
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            >
              <option>AI/ML Role or Freelance Build</option>
              <option>FastAPI / Gemini / Scikit-Learn MVP</option>
              <option>Flask / SQLite Business &amp; Accounting Software</option>
              <option>Interview / Technical Screening</option>
            </select>
          </label>

          <label className="block text-xs font-medium text-slate-300">
            Message
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your role, project scope, or timeline..."
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {sending ? 'Sending...' : 'Send Message'}
            </button>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>

          {status && <p className="text-xs font-medium text-emerald-400">{status}</p>}
        </form>
      </div>
    </section>
  );
}
