"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from 'next-intl';

type FormState = {
  name: string;
  email: string;
  message: string;
};

const INITIAL_STATE: FormState = { name: "", email: "", message: "" };

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent("Portfolio contact");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:gabriel@example.com?subject=${subject}&body=${body}`;
  }, [form.email, form.message, form.name]);

  useEffect(() => {
    if (!submitted) return;
    const t = window.setTimeout(() => setSubmitted(false), 4000);
    return () => window.clearTimeout(t);
  }, [submitted]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_STATE);
  };

  return (
    <div className="relative w-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-12">
        <header className="space-y-4">
          <p className="text-sm font-medium text-[color:var(--text-muted)] uppercase tracking-[0.25em]">
            {t('form.email')}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            {t('title')}
          </h1>
          <p className="max-w-2xl text-[color:var(--text-muted)] leading-relaxed">
            {t('description')}
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-semibold">{t('linkedin.title')}</h2>
            <p className="text-[color:var(--text-muted)]">
              {t('linkedin.description')}
            </p>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center font-medium underline underline-offset-4 hover:text-[color:var(--accent)]"
            >
              {t('linkedin.link')}
            </a>
          </div>

          <div className="glass-card rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-semibold">{t('email.title')}</h2>
            <p className="text-[color:var(--text-muted)]">
              {t('email.description')}
            </p>
            <a
              href={mailtoHref}
              className="inline-flex items-center font-medium underline underline-offset-4 hover:text-[color:var(--accent)]"
            >
              gabriel@example.com
            </a>
          </div>
        </section>

        <section className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">{t('form.title')}</h2>
            <p className="text-[color:var(--text-muted)]">
              {t('form.description')}
            </p>
          </div>

          {submitted && (
            <div className="rounded-xl border border-[color:var(--border)] bg-[color-mix(in_srgb,var(--bg-elevated)_70%,transparent)] px-4 py-3 text-sm">
              {t('form.success')}
            </div>
          )}

          <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4">
            <label className="space-y-1">
              <span className="text-sm font-medium">{t('form.name')}</span>
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-2 text-[color:var(--text)] outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">{t('form.email')}</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-2 text-[color:var(--text)] outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">{t('form.message')}</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                className="w-full resize-y rounded-xl border border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-2 text-[color:var(--text)] outline-none focus:ring-2 focus:ring-[color:var(--accent)]"
              />
            </label>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-6 py-2 font-semibold text-[color:var(--accent-foreground)] hover:opacity-90 transition-opacity"
              >
                {t('form.send')}
              </button>
              <span className="text-xs text-[color:var(--text-muted)]">
                {t('form.direct_email')}{" "}
                <a
                  className="underline underline-offset-4 hover:text-[color:var(--accent)]"
                  href={mailtoHref}
                >
                  gabriel@example.com
                </a>
              </span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

