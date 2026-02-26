'use client';

import { useLang } from '@/app/lib/i18n';
import { LINKS } from '@/app/config/links';

export default function LinkList() {
  const { t } = useLang();

  return (
    <nav className="w-full px-4 flex flex-col gap-3" aria-label="Links">
      {LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          {...(item.isExternal
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className="block w-full px-4 py-3 rounded-xl border transition-transform duration-150 ease-out hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderColor: 'var(--card-border)',
            color: 'var(--text-primary)',
          }}
        >
          <span className="font-semibold text-sm">{t(item.label)}</span>
          {item.description && (
            <span
              className="block text-xs mt-0.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t(item.description)}
            </span>
          )}
        </a>
      ))}
    </nav>
  );
}
