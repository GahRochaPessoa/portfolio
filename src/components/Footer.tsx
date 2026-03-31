import { Github, Linkedin, Twitter } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--bg)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row justify-between items-center">
        <p className="text-[color:var(--text-muted)] text-sm">© {new Date().getFullYear()} Gabriel Rocha Pessoa. {t('rights')}</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="text-[color:var(--text-muted)] hover:text-[color:var(--text)] transition-colors"><Github className="w-5 h-5" /></a>
          <a href="#" className="text-[color:var(--text-muted)] hover:text-[color:var(--text)] transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href="#" className="text-[color:var(--text-muted)] hover:text-[color:var(--text)] transition-colors"><Twitter className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}
