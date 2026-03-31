"use client";

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function onSelectChange(nextLocale: string) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onSelectChange('en')}
        className={`text-xs font-bold px-2 py-1 rounded transition-colors ${
          locale === 'en' 
            ? 'bg-[color:var(--accent)] text-[color:var(--accent-foreground)]' 
            : 'text-[color:var(--text-muted)] hover:text-[color:var(--text)]'
        } ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={isPending}
      >
        EN
      </button>
      <span className="text-[color:var(--border)]">|</span>
      <button
        onClick={() => onSelectChange('pt-BR')}
        className={`text-xs font-bold px-2 py-1 rounded transition-colors ${
          locale === 'pt-BR' 
            ? 'bg-[color:var(--accent)] text-[color:var(--accent-foreground)]' 
            : 'text-[color:var(--text-muted)] hover:text-[color:var(--text)]'
        } ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={isPending}
      >
        PT
      </button>
    </div>
  );
}
