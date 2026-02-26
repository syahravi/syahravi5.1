import type { I18NText } from '@/app/config/i18n';

export type LinkItem = {
  id: string;
  label: I18NText;
  description?: I18NText;
  href: string;
  isExternal: boolean;
};

export const LINKS: LinkItem[] = [
  {
    id: 'portfolio',
    label: { id: 'Portofolio', en: 'Portfolio' },
    description: {
      id: 'Lihat proyek yang pernah saya bangun',
      en: 'See projects I have built',
    },
    href: 'https://github.com/syahravi',
    isExternal: true,
  },
  {
    id: 'writing',
    label: { id: 'Tulisan', en: 'Writing' },
    description: {
      id: 'Esai dan catatan tentang teknologi & kehidupan',
      en: 'Essays and notes on technology & life',
    },
    href: 'https://syahravi.com/writing',
    isExternal: true,
  },
  {
    id: 'projects',
    label: { id: 'Proyek', en: 'Projects' },
    description: {
      id: 'Produk dan eksperimen yang sedang saya kerjakan',
      en: 'Products and experiments I am working on',
    },
    href: 'https://syahravi.com/projects',
    isExternal: true,
  },
];
