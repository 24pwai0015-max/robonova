import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';

export function WhatIsRoboNova() {
  return (
    <section className="section-padding container-width">
      <SectionHeader 
        eyebrow="ABOUT" 
        title="What is RoboNova?" 
        align="left"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center">
        <div className="flex flex-col gap-6 text-text-secondary leading-relaxed">
          <p className="text-lg text-text-primary">
            RoboNova is an open robotics and AI project focused on building an intelligent machine from the ground up.
          </p>
          <p>
            This journey explores the intersection of robotics, artificial intelligence, electronics, computer vision, and embedded systems. It is not just about the final product, but the authentic learning process of engineering a system capable of perceiving its environment, reasoning about it, and taking action.
          </p>
          <p>
            By documenting the research, development, and integration of these disciplines, RoboNova serves as both a laboratory and an open resource for intelligent systems engineering.
          </p>
        </div>
        
        <div className="relative">
          <Card className="p-8 border-accent/20 bg-bg-secondary/50" accentBorder>
            <div className="flex flex-col items-center gap-6">
              <div className="w-full p-4 border border-border-accent rounded-lg bg-bg-elevated text-center relative z-10">
                <h3 className="text-accent font-mono text-lg mb-1">SENSE</h3>
                <p className="text-sm text-text-secondary">Computer Vision & Sensors</p>
              </div>
              
              <div className="w-px h-8 bg-border-accent animate-pulse"></div>
              
              <div className="w-full p-4 border border-border-accent rounded-lg bg-bg-elevated text-center relative z-10">
                <h3 className="text-accent font-mono text-lg mb-1">THINK</h3>
                <p className="text-sm text-text-secondary">AI & Processing</p>
              </div>
              
              <div className="w-px h-8 bg-border-accent animate-pulse"></div>
              
              <div className="w-full p-4 border border-border-accent rounded-lg bg-bg-elevated text-center relative z-10">
                <h3 className="text-accent font-mono text-lg mb-1">ACT</h3>
                <p className="text-sm text-text-secondary">Motors & Kinematics</p>
              </div>
            </div>
            {/* Background connecting line */}
            <div className="absolute top-12 bottom-12 left-1/2 -translate-x-1/2 w-px bg-border-accent/30 z-0"></div>
          </Card>
        </div>
      </div>
    </section>
  );
}
