import type { I18NText } from '@/app/config/i18n';

export type HeroContent = {
  name: string;
  role: I18NText;
  narrative: I18NText;
  avatarSrc: string;
  avatarAlt: I18NText;
};

export type CTAContent = {
  label: I18NText;
  href: string;
};

export const HERO: HeroContent = {
  name: 'Syahravi',
  role: {
    id: 'Founder Engineer — Builder, Pemikir, Penulis',
    en: 'Founder Engineer — Builder, Thinker, Writer',
  },
  narrative: {
    id: 'Saya membangun produk digital yang bermakna, berpikir mendalam, dan menulis tentang perjalanan ini.',
    en: 'I build meaningful digital products, think deeply, and write about the journey.',
  },
  avatarSrc: '/avatar.jpg',
  avatarAlt: {
    id: 'Foto profil Syahravi',
    en: 'Syahravi profile photo',
  },
};

export const PRIMARY_CTA: CTAContent = {
  label: {
    id: 'Hubungi Saya',
    en: 'Get in Touch',
  },
  href: 'mailto:hello@syahravi.com',
};
