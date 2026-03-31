import { ArrowRight, Code, Terminal, Zap } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function Home() {
  const t = useTranslations('Home');

  const features = [
    {
      icon: <Code className="w-6 h-6 text-[color:var(--accent)]" />,
      title: t('features.clean_architecture.title'),
      description: t('features.clean_architecture.description')
    },
    {
      icon: <Zap className="w-6 h-6 text-purple-400" />,
      title: t('features.high_performance.title'),
      description: t('features.high_performance.description')
    },
    {
      icon: <Terminal className="w-6 h-6 text-emerald-400" />,
      title: t('features.modern_stack.title'),
      description: t('features.modern_stack.description')
    }
  ];

  return (
    <div className="relative overflow-hidden w-full">
      {/* Dynamic Background Effect - Theme Aware */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[color-mix(in_srgb,var(--accent)_15%,transparent)] via-[color:var(--bg)] to-[color:var(--bg)]"></div>
      
      {/* Decorative Blur */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-[color:var(--accent)] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-[color:var(--accent-cta)] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="text-center space-y-8 flex flex-col items-center">
          <div className="inline-flex items-center space-x-2 bg-[color-mix(in_srgb,var(--bg-elevated)_50%,transparent)] rounded-full px-4 py-1.5 border border-[color:var(--border)]">
            <span className="flex w-2 h-2 rounded-full bg-[color:var(--accent-cta)] animate-ping"></span>
            <span className="text-xs font-medium text-[color:var(--text-muted)]">{t('badge')}</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            <div className="relative w-24 h-24 md:w-32 md:h-32 p-3 rounded-2xl bg-[color-mix(in_srgb,var(--bg-elevated)_60%,transparent)] border border-[color:var(--border)] backdrop-blur-xl shadow-xl transition-all hover:scale-105 hover:-rotate-3 duration-500 group overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-[color:var(--accent)]/10 to-[color:var(--accent-cta)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Image 
                src="/logo.png" 
                alt="Logo" 
                fill 
                className="object-contain p-4 drop-shadow-md"
                priority
              />
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[color:var(--text)] text-center md:text-left leading-tight">
              {t('title_prefix')} <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[color:var(--accent)] to-[color:var(--accent-cta)] animate-gradient-xy">Gabriel</span>
            </h1>
          </div>
          
          <p className="mt-4 max-w-2xl text-xl text-[color:var(--text-muted)] leading-relaxed font-light">
            {t('description')}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mt-10">
            <Link href="/about" className="group relative px-8 py-3 bg-[color:var(--accent-cta)] text-[color:var(--accent-foreground)] font-semibold rounded-full hover:scale-105 transition-all duration-300">
              <span className="flex items-center">
                {t('cta_explore')}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link href="/contact" className="px-8 py-3 bg-transparent border border-[color:var(--border)] text-[color:var(--text)] font-medium rounded-full hover:bg-[color:var(--bg-elevated)] transition-all duration-300">
              {t('cta_contact')}
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {features.map((feature, i) => (
            <div key={i} className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-12 h-12 bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] rounded-xl flex items-center justify-center mb-6 border border-[color-mix(in_srgb,var(--accent)_20%,transparent)] group-hover:bg-[color-mix(in_srgb,var(--accent)_20%,transparent)] transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-[color:var(--text)] mb-3">{feature.title}</h3>
              <p className="text-[color:var(--text-muted)] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
