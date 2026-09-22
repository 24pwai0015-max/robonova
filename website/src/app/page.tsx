import { HeroSection } from '@/components/home/HeroSection';
import { CurrentStatus } from '@/components/home/CurrentStatus';
import { WhatIsRoboNova } from '@/components/home/WhatIsRoboNova';
import { VisionSection } from '@/components/home/VisionSection';
import { ProgressSection } from '@/components/home/ProgressSection';
import { TechStackSection } from '@/components/home/TechStackSection';
import { LatestDevelopment } from '@/components/home/LatestDevelopment';
import { RoadmapPreview } from '@/components/home/RoadmapPreview';
import { FollowTheBuild } from '@/components/home/FollowTheBuild';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <CurrentStatus />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <WhatIsRoboNova />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <VisionSection />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <LatestDevelopment />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <ProgressSection />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <TechStackSection />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <RoadmapPreview />
      </ScrollReveal>
      
      <div className="engineering-line"></div>
      <ScrollReveal>
        <FollowTheBuild />
      </ScrollReveal>
    </main>
  );
}
