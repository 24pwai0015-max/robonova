import React from 'react';
import { Card } from '@/components/ui/Card';
import { robotSpecs } from '@/data/robot';

export function ConceptSection() {
  const { specs } = robotSpecs;

  return (
    <section className="section-padding container-width">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-slide-in-left">
          <h2 className="heading-lg text-primary">What is RoboNova?</h2>
          <p className="text-secondary text-lg leading-relaxed">
            RoboNova is an AI-powered humanoid service assistant robot designed to bridge the gap between human interaction and machine intelligence. With advanced sensory perception and a powerful AI brain, it aims to assist, communicate, and learn in dynamic environments.
          </p>
          <div className="pt-4">
            <div className="engineering-line w-full" />
          </div>
        </div>

        <div className="animate-slide-up delay-200">
          <Card hover accentBorder className="p-8">
            <h3 className="font-mono text-accent mb-6 text-xl">HARDWARE_SPECS</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-tertiary font-mono text-sm uppercase">Height</p>
                <p className="text-primary font-medium">{specs.height}</p>
              </div>
              <div className="space-y-1">
                <p className="text-tertiary font-mono text-sm uppercase">Weight</p>
                <p className="text-primary font-medium">{specs.weight}</p>
              </div>
              <div className="space-y-1">
                <p className="text-tertiary font-mono text-sm uppercase">Movement</p>
                <p className="text-primary font-medium">{specs.movement}</p>
              </div>
              <div className="space-y-1">
                <p className="text-tertiary font-mono text-sm uppercase">Power</p>
                <p className="text-primary font-medium">{specs.power}</p>
              </div>
              <div className="space-y-1">
                <p className="text-tertiary font-mono text-sm uppercase">Communication</p>
                <p className="text-primary font-medium">{specs.communication}</p>
              </div>
              <div className="space-y-1">
                <p className="text-tertiary font-mono text-sm uppercase">Controller</p>
                <p className="text-primary font-medium">{specs.controller}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
