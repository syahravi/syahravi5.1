import Hero from '@/app/components/Hero';
import PrimaryCTA from '@/app/components/PrimaryCTA';
import LinkList from '@/app/components/LinkList';
import TextCard from '@/app/components/TextCard';
import SocialIcons from '@/app/components/SocialIcons';
import LanguageToggle from '@/app/components/LanguageToggle';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center">
      <div className="absolute top-4 right-4 z-10">
        <LanguageToggle />
      </div>

      <div className="w-full max-w-[520px] flex flex-col gap-5 pb-12">
        <Hero />
        <PrimaryCTA />
        <LinkList />
        <TextCard />
        <SocialIcons />
      </div>
    </main>
  );
}
