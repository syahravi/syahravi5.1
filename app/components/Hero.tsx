'use client';

import Image from 'next/image';
import { useLang } from '@/app/lib/i18n';
import { HERO } from '@/app/config/content';

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="flex flex-col items-center gap-4 text-center pt-12 pb-6 px-4">
      <div className="relative w-20 h-20 rounded-full overflow-hidden"
        style={{ boxShadow: '0 0 0 2px var(--card-border)' }}>
        <Image
          src={HERO.avatarSrc}
          alt={t(HERO.avatarAlt)}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col gap-1">
        <h1
          className="text-2xl font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {HERO.name}
        </h1>
        <p
          className="text-sm font-medium"
          style={{ color: 'var(--accent)' }}
        >
          {t(HERO.role)}
        </p>
      </div>

      <p
        className="text-sm leading-relaxed max-w-xs"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t(HERO.narrative)}
      </p>
    </section>
  );
}
