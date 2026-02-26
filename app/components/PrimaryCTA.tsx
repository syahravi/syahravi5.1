'use client';

import { useLang } from '@/app/lib/i18n';
import { PRIMARY_CTA } from '@/app/config/content';

export default function PrimaryCTA() {
  const { t } = useLang();

  return (
    <div className="w-full px-4">
      <a
        href={PRIMARY_CTA.href}
        className="block w-full text-center px-6 py-3 rounded-xl text-sm font-semibold tracking-wide text-white transition-transform duration-150 ease-out hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:scale-[1.03]"
        style={{
          backgroundColor: 'var(--accent)',
          boxShadow: '0 4px 24px color-mix(in srgb, var(--accent) 35%, transparent)',
          // @ts-ignore - CSS custom property
          '--tw-ring-color': 'var(--accent)',
          '--tw-ring-offset-color': 'var(--bg-light)',
        }}
        aria-label={t(PRIMARY_CTA.label)}
      >
        {t(PRIMARY_CTA.label)}
      </a>
    </div>
  );
}
