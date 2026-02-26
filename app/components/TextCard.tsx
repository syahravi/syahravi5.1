'use client';

import { useLang } from '@/app/lib/i18n';
import { TEXT_CARDS } from '@/app/config/textcards';

export default function TextCard() {
  const { t } = useLang();

  return (
    <div
      className="mx-4 px-4 py-4 rounded-xl border"
      style={{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--card-border)',
      }}
    >
      <ul className="flex flex-col gap-3">
        {TEXT_CARDS.map((item) => (
          <li
            key={item.id}
            className="text-xs leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t(item.text)}
          </li>
        ))}
      </ul>
    </div>
  );
}
