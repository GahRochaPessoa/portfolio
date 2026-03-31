"use client";

import { Link } from "@/i18n/routing";
import { useTheme } from "./ThemeProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations } from 'next-intl';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations('Navbar');

  return (
    <nav className="fixed top-0 w-full z-50 glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-xl font-bold tracking-tighter hover:text-[color:var(--accent)] transition-colors"
            >
              Gabriel.Dev
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-sm font-medium hover:text-[color:var(--accent)] transition-colors"
            >
              {t('home')}
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium hover:text-[color:var(--accent)] transition-colors"
            >
              {t('about')}
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium hover:text-[color:var(--accent)] transition-colors"
            >
              {t('blog')}
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium hover:text-[color:var(--accent)] transition-colors"
            >
              {t('contact')}
            </Link>
            
            <div className="h-6 w-px bg-[color:var(--border)] mx-2" />
            
            <LanguageSwitcher />

            <button
              type="button"
              onClick={toggleTheme}
              className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--bg-elevated)] text-[color:var(--text)] shadow-sm hover:bg-[color-mix(in_srgb,var(--bg-elevated)_70%,transparent)] transition-colors"
              aria-label="Toggle color theme"
            >
              <span className="text-xs">{theme === "dark" ? "🌙" : "☀️"}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
