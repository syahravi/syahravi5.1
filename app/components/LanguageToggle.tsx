'use client';

import { useLang } from '@/app/lib/i18n';

export default function LanguageToggle() {
  const { lang, setLang } = useLang();

  return (
    <div
      className="flex items-center gap-1 text-xs font-medium"
      role="group"
      aria-label="Language toggle"
    >
      <button
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className="px-2 py-1 rounded transition-all duration-100 focus-visible:outline-none focus-visible:ring-2"
        style={{
          color: lang === 'id' ? 'var(--accent)' : 'var(--text-secondary)',
          fontWeight: lang === 'id' ? 600 : 400,
          opacity: lang === 'id' ? 1 : 0.6,
        }}
      >
        ID
      </button>

      <span
        className="select-none"
        style={{ color: 'var(--text-secondary)', opacity: 0.4, fontSize: '10px' }}
        aria-hidden="true"
      >
        |
      </span>

      <button
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className="px-2 py-1 rounded transition-all duration-100 focus-visible:outline-none focus-visible:ring-2"
        style={{
          color: lang === 'en' ? 'var(--accent)' : 'var(--text-secondary)',
          fontWeight: lang === 'en' ? 600 : 400,
          opacity: lang === 'en' ? 1 : 0.6,
        }}
      >
        EN
      </button>
    </div>
  );
}
