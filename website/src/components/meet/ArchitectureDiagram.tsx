'use client';

import React, { useState } from 'react';
import { robotSpecs } from '@/data/robot';

const descriptions: Record<string, string> = {
  'SENSORS': 'Gathers environmental data via cameras, mics, and touch.',
  'PERCEPTION': 'Processes raw data into understandable formats.',
  'AI BRAIN': 'Core intelligence: reasoning, NLP, and path planning.',
  'DECISION': 'Selects optimal actions based on perceived state.',
  'CONTROL': 'Translates decisions into motor commands.',
  'ACTUATORS': 'Physical execution via motors and servos.'
};

export function ArchitectureDiagram() {
  const { architectureFlow } = robotSpecs;
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section className="section-padding container-width">
      <div className="text-center mb-16 animate-slide-up">
        <h2 className="heading-lg mb-4 text-primary">System Architecture</h2>
        <p className="text-secondary max-w-2xl mx-auto">
          The core processing pipeline that enables RoboNova to perceive, think, and act in real-time.
        </p>
      </div>

      <div className="relative max-w-lg mx-auto flex flex-col items-center">
        {architectureFlow.map((node, index) => {
          const isAiBrain = node === 'AI BRAIN';
          const isHovered = hoveredNode === node;
          const isLast = index === architectureFlow.length - 1;

          return (
            <React.Fragment key={node}>
              <div
                className={`
                  relative z-10 w-full glass-card p-6 transition-all duration-300
                  ${isAiBrain ? 'border-accent animate-pulse-glow shadow-[0_0_15px_rgba(0,212,255,0.2)]' : 'border-border'}
                  ${isHovered && !isAiBrain ? 'border-accent-dim scale-105' : ''}
                  ${isHovered && isAiBrain ? 'scale-105' : ''}
                `}
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center text-center">
                  <h3 className={`font-mono font-bold text-xl mb-2 ${isAiBrain ? 'text-accent' : 'text-primary'}`}>
                    {node}
                  </h3>
                  <p className="text-secondary text-sm">
                    {descriptions[node]}
                  </p>
                </div>
              </div>

              {!isLast && (
                <div className="flex flex-col items-center my-2 h-12 relative animate-fade-in" style={{ animationDelay: `${index * 100 + 50}ms` }}>
                  <div className="w-[1px] h-full bg-gradient-to-b from-accent to-accent-dim" />
                  <div className="absolute bottom-0 w-2 h-2 border-b border-r border-accent transform rotate-45 translate-y-1" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
