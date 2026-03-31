import { getSortedPostsData } from '@/lib/blog';
import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';

export default async function BlogIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const posts = await getSortedPostsData(locale);
  const t = await getTranslations('Blog');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 space-y-12">
      <header className="space-y-4 text-center">
        <p className="text-sm font-medium text-[color:var(--text-muted)] uppercase tracking-[0.25em]">
          Blog
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          {t('title')}
        </h1>
        <p className="max-w-2xl mx-auto text-[color:var(--text-muted)] leading-relaxed text-lg font-light">
          {t('description')}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 mt-16">
        {posts.length > 0 ? (
          posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-card p-8 rounded-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3 text-xs font-medium text-[color:var(--accent)] uppercase tracking-wider">
                  <span>{post.date}</span>
                </div>
                <h2 className="text-2xl font-bold text-[color:var(--text)] group-hover:text-[color:var(--accent)] transition-colors">
                  {post.title}
                </h2>
                <p className="text-[color:var(--text-muted)] leading-relaxed line-clamp-2">
                  {post.description}
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] border border-[color-mix(in_srgb,var(--accent)_20%,transparent)] text-[color:var(--accent)] group-hover:bg-[color:var(--accent)] group-hover:text-[color:var(--accent-foreground)] transition-all">
                  →
                </span>
              </div>
            </Link>
          ))
        ) : (
          <div className="text-center py-20 bg-[color:var(--bg-elevated)] rounded-3xl border border-[color:var(--border)]">
            <p className="text-[color:var(--text-muted)]">{t('no_posts')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
