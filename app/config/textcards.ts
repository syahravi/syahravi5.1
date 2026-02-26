import type { I18NText } from '@/app/config/i18n';

export type TextCardItem = {
  id: string;
  text: I18NText;
};

export const TEXT_CARDS: TextCardItem[] = [
  {
    id: 'reflection-1',
    text: {
      id: 'Teknologi terbaik adalah yang tidak terasa seperti teknologi.',
      en: 'The best technology is the kind that does not feel like technology.',
    },
  },
  {
    id: 'reflection-2',
    text: {
      id: 'Bangun perlahan, bangun dengan benar.',
      en: 'Build slowly, build right.',
    },
  },
  {
    id: 'reflection-3',
    text: {
      id: 'Setiap baris kode adalah keputusan. Buat dengan sadar.',
      en: 'Every line of code is a decision. Make it consciously.',
    },
  },
];
