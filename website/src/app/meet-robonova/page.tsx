import React from 'react';
import { Metadata } from 'next';
import { ConceptSection } from '@/components/meet/ConceptSection';
import { ArchitectureDiagram } from '@/components/meet/ArchitectureDiagram';
import { ComponentSections } from '@/components/meet/ComponentSections';
import { GridBackground } from '@/components/ui/GridBackground';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Meet RoboNova — Robot Architecture & Design',
  description: 'Explore the hardware specs, system architecture, and technical components behind the RoboNova intelligent humanoid service robot.',
};

export default function MeetRobonovaPage() {
  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Hero Section */}
      <section className="relative section-padding container-width flex flex-col items-center justify-center text-center min-h-[60vh]">
        <div className="absolute inset-0 z-0 opacity-40">
          <GridBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-primary/50 to-bg-primary" />
        </div>
        
        <div className="relative z-10 space-y-6 max-w-3xl animate-fade-in">
          <p className="eyebrow">THE ROBOT</p>
          <h1 className="heading-xl text-primary">Meet RoboNova</h1>
          <p className="text-secondary text-lg md:text-xl max-w-2xl mx-auto">
            An intelligent humanoid service robot designed to assist, communicate, and learn.
          </p>
        </div>
      </section>

      <ConceptSection />
      
      <div className="container-width py-8">
        <div className="engineering-line w-full" />
      </div>

      <ArchitectureDiagram />

      <div className="container-width py-8">
        <div className="engineering-line w-full" />
      </div>

      <ComponentSections />

      {/* CTA Section */}
      <section className="section-padding container-width text-center">
        <div className="glass-card p-12 max-w-4xl mx-auto relative overflow-hidden border-accent-dim">
          <div className="absolute inset-0 bg-accent/5" />
          <div className="relative z-10 space-y-6">
            <h2 className="heading-lg text-primary">Follow the Development</h2>
            <p className="text-secondary max-w-xl mx-auto text-lg">
              Discover the engineering roadmap and see how RoboNova evolves from concept to intelligent machine.
            </p>
            <div className="pt-4">
              <Button href="/journey" variant="primary" size="lg">
                View The Journey
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
