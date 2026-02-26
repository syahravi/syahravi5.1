'use client';

import { Github, Linkedin, Instagram, Youtube, Mail } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { useLang } from '@/app/lib/i18n';
import { SOCIALS, type SocialIconName } from '@/app/config/socials';
import type { ComponentType } from 'react';

const ICON_MAP: Record<SocialIconName, ComponentType<LucideProps>> = {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
};

export default function SocialIcons() {
  const { t } = useLang();

  return (
    <div
      className="flex items-center justify-center gap-5 py-2"
      role="list"
      aria-label="Social links"
    >
      {SOCIALS.map((social) => {
        const Icon = ICON_MAP[social.iconName];

        return (
          <a
            key={social.id}
            href={social.href}
            aria-label={t(social.ariaLabel)}
            role="listitem"
            {...(!social.isEmail
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
            className="transition-all duration-150 ease-out opacity-65 hover:opacity-100 hover:-translate-y-0.5 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 rounded-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Icon size={20} strokeWidth={1.5} aria-hidden />
          </a>
        );
      })}
    </div>
  );
}
