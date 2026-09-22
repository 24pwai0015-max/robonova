import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { GridBackground } from '@/components/ui/GridBackground';

export const metadata: Metadata = {
  title: 'The Builder — RoboNova',
  description: 'The mind and motivation behind the RoboNova project.',
};

export default function BuilderPage() {
  return (
    <main className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <GridBackground />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        
        {/* Hero Section */}
        <div className="mb-20 text-center animate-fade-in pt-12">
          <SectionHeader 
            eyebrow="THE MIND BEHIND THE MACHINE" 
            title="The Builder" 
            align="center"
          />
        </div>

        <div className="space-y-16 animate-slide-up">
          
          {/* Origin Story */}
          <section>
            <SectionHeader 
              eyebrow="ORIGIN" 
              title="Why RoboNova" 
              className="mb-8"
            />
            <Card padding="lg">
              <p className="text-[#f0f0f5] text-lg leading-relaxed mb-6">
                A passion for understanding how intelligent machines work. Not content with just using AI — driven to build it from the ground up.
              </p>
              <p className="text-[#8888a0] leading-relaxed">
                RoboNova is the result of that curiosity. It represents a commitment to dissecting the complexities of artificial intelligence, robotics, and hardware integration. It's not about relying on high-level abstractions, but about understanding the fundamental mathematical and physical principles that make intelligent behavior possible.
              </p>
            </Card>
          </section>

          {/* Background */}
          <section>
            <SectionHeader 
              eyebrow="BACKGROUND" 
              title="AI & Technology" 
              className="mb-8"
            />
            <Card padding="lg">
              <p className="text-[#8888a0] leading-relaxed">
                With a deep focus on artificial intelligence, machine learning, and data science, the journey has expanded into the physical world of robotics and computer vision. The current phase is dedicated to building foundational knowledge through rigorous, structured self-learning — bridging the gap between software intelligence and hardware execution.
              </p>
            </Card>
          </section>

          {/* Philosophy */}
          <section>
            <SectionHeader 
              eyebrow="PHILOSOPHY" 
              title="Building Philosophy" 
              className="mb-8"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card hoverEffect padding="md" className="flex flex-col h-full">
                <div className="w-10 h-10 rounded bg-[#9ec644]/15 border border-[#9ec644]/30 flex items-center justify-center mb-4 shadow-[0_0_8px_rgba(158,198,68,0.2)]">
                  <span className="text-[#9ec644] font-mono font-bold">01</span>
                </div>
                <h3 className="text-[#f2f5ef] font-bold text-lg mb-2">Learn by Building</h3>
                <p className="text-[#c5d0bf] text-sm flex-grow">
                  True understanding comes from doing. Theory is only as valuable as its practical application in the real world.
                </p>
              </Card>

              <Card hoverEffect padding="md" className="flex flex-col h-full">
                <div className="w-10 h-10 rounded bg-[#9ec644]/15 border border-[#9ec644]/30 flex items-center justify-center mb-4 shadow-[0_0_8px_rgba(158,198,68,0.2)]">
                  <span className="text-[#9ec644] font-mono font-bold">02</span>
                </div>
                <h3 className="text-[#f2f5ef] font-bold text-lg mb-2">Document Everything</h3>
                <p className="text-[#c5d0bf] text-sm flex-grow">
                  Share the journey openly. Detailed documentation not only solidifies learning but also leaves a trail for others to follow.
                </p>
              </Card>

              <Card hoverEffect padding="md" className="flex flex-col h-full">
                <div className="w-10 h-10 rounded bg-[#9ec644]/15 border border-[#9ec644]/30 flex items-center justify-center mb-4 shadow-[0_0_8px_rgba(158,198,68,0.2)]">
                  <span className="text-[#9ec644] font-mono font-bold">03</span>
                </div>
                <h3 className="text-[#f2f5ef] font-bold text-lg mb-2">First Principles</h3>
                <p className="text-[#c5d0bf] text-sm flex-grow">
                  Master fundamentals before frameworks. Rely on deep understanding of the core mechanics rather than surface-level tools.
                </p>
              </Card>
            </div>
          </section>

          {/* Vision */}
          <section>
            <SectionHeader 
              eyebrow="VISION" 
              title="Long-Term Vision" 
              className="mb-8"
            />
            <Card padding="lg" accentTop>
              <p className="text-[#f0f0f5] text-lg font-medium leading-relaxed mb-4">
                Build an intelligent machine that can sense, understand, think, decide, act, and learn.
              </p>
              <p className="text-[#8888a0] leading-relaxed">
                This is not just a weekend project — it is a lifelong pursuit of artificial general intelligence embodied in a physical form. The path is long, but every line of code, every circuit soldered, and every algorithm trained is a step toward that ultimate goal.
              </p>
            </Card>
          </section>

          {/* Connect CTA */}
          <section className="text-center pt-8 border-t border-[#1e1e2e]">
            <h3 className="text-2xl font-bold text-[#f0f0f5] mb-6">Interested in the journey?</h3>
            <Button href="/connect" size="lg" variant="primary">
              Connect
            </Button>
          </section>

        </div>
      </div>
    </main>
  );
}
