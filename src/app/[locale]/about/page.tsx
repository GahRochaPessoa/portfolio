import { Link } from "@/i18n/routing";
import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('About');

  const sections = [
    { id: "who-am-i", label: t('sections.who_am_i.label') },
    { id: "education", label: t('sections.education.label') },
    { id: "projects", label: t('sections.projects.label') },
    { id: "skills", label: t('sections.skills.label') },
  ];

  return (
    <div className="relative w-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-12">
        <header className="space-y-4">
          <p className="text-sm font-medium text-[color:var(--text-muted)] uppercase tracking-[0.25em]">
            {t('sections.who_am_i.label')}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            {t('title')}
          </h1>
          <p className="max-w-2xl text-[color:var(--text-muted)] leading-relaxed">
            {t('description')}
          </p>
        </header>

        <nav className="sticky top-16 z-20 border-b border-[color:var(--border)] bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur flex gap-3 py-3 overflow-x-auto">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border border-transparent text-[color:var(--text-muted)] hover:text-[color:var(--text)] hover:border-[color:var(--border)] bg-[color-mix(in_srgb,var(--bg-elevated)_60%,transparent)] transition-colors"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <main className="space-y-10 md:space-y-12">
          <section
            id="who-am-i"
            className="glass-card rounded-2xl p-6 md:p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold">{t('sections.who_am_i.label')}</h2>
            <p className="text-[color:var(--text-muted)] leading-relaxed">
              {t('sections.who_am_i.content')}
            </p>
          </section>

          <section
            id="education"
            className="glass-card rounded-2xl p-6 md:p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold">{t('sections.education.label')}</h2>
            <p className="text-[color:var(--text-muted)] leading-relaxed">
              {t('sections.education.content')}
            </p>
          </section>

          <section
            id="projects"
            className="glass-card rounded-2xl p-6 md:p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold">{t('sections.projects.label')}</h2>
            <p className="text-[color:var(--text-muted)] leading-relaxed">
              {t('sections.projects.content')}
            </p>
            <p className="text-[color:var(--text-muted)] text-sm">
              {t('sections.projects.tip')}
            </p>
          </section>

          <section
            id="skills"
            className="glass-card rounded-2xl p-6 md:p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold">{t('sections.skills.label')}</h2>
            <p className="text-[color:var(--text-muted)] leading-relaxed">
              {t('sections.skills.content')}
            </p>
          </section>

          <footer className="pt-4 text-sm text-[color:var(--text-muted)]">
            <span>
              {t('footer')}{" "}
              <Link
                href="/contact"
                className="underline underline-offset-4 hover:text-[color:var(--accent)]"
              >
                {t('footer_link')}
              </Link>
              .
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}

