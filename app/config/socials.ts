import type { I18NText } from '@/app/config/i18n';

export type SocialIconName = 'Github' | 'Linkedin' | 'Instagram' | 'Youtube' | 'Mail';

export type SocialItem = {
  id: string;
  iconName: SocialIconName;
  href: string;
  ariaLabel: I18NText;
  isEmail?: boolean;
};

export const SOCIALS: SocialItem[] = [
  {
    id: 'github',
    iconName: 'Github',
    href: 'https://github.com/syahravi',
    ariaLabel: {
      id: 'Profil GitHub Syahravi',
      en: 'Syahravi GitHub profile',
    },
  },
  {
    id: 'linkedin',
    iconName: 'Linkedin',
    href: 'https://linkedin.com/in/syahravi',
    ariaLabel: {
      id: 'Profil LinkedIn Syahravi',
      en: 'Syahravi LinkedIn profile',
    },
  },
  {
    id: 'instagram',
    iconName: 'Instagram',
    href: 'https://instagram.com/syahravi',
    ariaLabel: {
      id: 'Profil Instagram Syahravi',
      en: 'Syahravi Instagram profile',
    },
  },
  {
    id: 'youtube',
    iconName: 'Youtube',
    href: 'https://youtube.com/@syahravi',
    ariaLabel: {
      id: 'Kanal YouTube Syahravi',
      en: 'Syahravi YouTube channel',
    },
  },
  {
    id: 'email',
    iconName: 'Mail',
    href: 'mailto:hello@syahravi.com',
    ariaLabel: {
      id: 'Kirim email ke Syahravi',
      en: 'Send email to Syahravi',
    },
    isEmail: true,
  },
];
