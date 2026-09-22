import React from 'react';
import { Metadata } from 'next';
import { Timeline } from '@/components/journey/Timeline';
import { GridBackground } from '@/components/ui/GridBackground';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'The Journey — RoboNova',
  description: 'Follow the development roadmap of RoboNova, from initial concepts to a fully autonomous intelligent machine.',
};

const learningFlow = [
  'LEARN', 'UNDERSTAND', 'DESIGN', 'BUILD', 'TEST', 'FAIL', 'IMPROVE', 'CREATE INTELLIGENCE', 'BUILD THE MACHINE'
];

export default function JourneyPage() {
  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Hero Section */}
      <section className="relative section-padding container-width flex flex-col items-center justify-center text-center min-h-[50vh]">
        <div className="absolute inset-0 z-0 opacity-40">
          <GridBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-primary/50 to-bg-primary" />
        </div>
        
        <div className="relative z-10 space-y-6 max-w-4xl animate-fade-in">
          <p className="eyebrow">THE PATH</p>
          <h1 className="heading-xl text-primary">The Journey</h1>
          <p className="text-secondary text-lg md:text-xl max-w-2xl mx-auto">
            Building an intelligent humanoid robot is a complex process. Here is the roadmap and learning progression that makes RoboNova possible.
          </p>
        </div>
      </section>

      {/* Learning Flow */}
      <section className="container-width py-12 animate-slide-up delay-200">
        <div className="glass-card p-8 border-accent-dim bg-bg-elevated/50">
          <div className="flex flex-wrap items-center justify-center gap-y-4 gap-x-2 md:gap-x-4 text-sm md:text-base font-mono font-medium">
            {learningFlow.map((step, index) => (
              <React.Fragment key={step}>
                <span className={index >= learningFlow.length - 2 ? 'text-accent' : 'text-primary'}>
                  {step}
                </span>
                {index < learningFlow.length - 1 && (
                  <span className="text-border-accent">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding pt-0">
        <Timeline />
      </section>

      {/* CTA Section */}
      <section className="section-padding container-width text-center">
        <div className="glass-card p-12 max-w-4xl mx-auto relative overflow-hidden border-accent-dim">
          <div className="absolute inset-0 bg-accent/5" />
          <div className="relative z-10 space-y-6">
            <h2 className="heading-lg text-primary">Join the Process</h2>
            <p className="text-secondary max-w-xl mx-auto text-lg">
              Explore the Learning Lab to find resources, tutorials, and deep dives into the technologies that power RoboNova.
            </p>
            <div className="pt-4">
              <Button href="/learning-lab" variant="primary" size="lg">
                Start Learning
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
