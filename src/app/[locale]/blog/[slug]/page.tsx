import { getPostData } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = await getPostData(slug, locale);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <div className="mb-12 space-y-6">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-medium text-[color:var(--text-muted)] hover:text-[color:var(--accent)] transition-colors"
        >
          ← Back to blog
        </Link>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-medium text-[color:var(--accent)] uppercase tracking-wider">
            <span>{post.date}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[color:var(--text)]">
            {post.title}
          </h1>
          <p className="text-xl text-[color:var(--text-muted)] leading-relaxed font-light italic border-l-4 border-[color:var(--accent)] pl-6 py-2">
            {post.description}
          </p>
        </div>
      </div>

      <div className="glass-card p-8 md:p-12 rounded-3xl">
        <div 
          className="prose prose-invert max-w-none 
          prose-headings:text-[color:var(--text)] 
          prose-p:text-[color:var(--text-muted)] 
          prose-a:text-[color:var(--accent)] 
          prose-strong:text-[color:var(--text)] 
          prose-code:text-[color:var(--accent)] 
          prose-pre:bg-[color:var(--bg-elevated)]
          prose-pre:border prose-pre:border-[color:var(--border)]
          prose-li:text-[color:var(--text-muted)]"
          dangerouslySetInnerHTML={{ __html: post.contentHtml || '' }} 
        />
      </div>

      <footer className="mt-16 pt-8 border-t border-[color:var(--border)]">
        <Link
          href="/blog"
          className="text-[color:var(--accent)] font-semibold hover:underline"
        >
          View all posts
        </Link>
      </footer>
    </article>
  );
}
