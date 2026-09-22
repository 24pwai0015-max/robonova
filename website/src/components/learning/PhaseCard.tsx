import React from 'react';
import { WeekAccordion } from './WeekAccordion';
import { LearningPhase } from '@/data/learning';

interface PhaseCardProps {
  phase: LearningPhase;
}

export function PhaseCard({ phase }: PhaseCardProps) {
  return (
    <div className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#ffffff] tracking-tight mb-2">
          {phase.title}
        </h2>
        <div className="h-0.5 w-full bg-gradient-to-r from-[#9ec644] to-transparent opacity-60" />
      </div>
      
      <div className="space-y-4">
        {phase.weeks.map((week) => (
          <WeekAccordion key={week.id} week={week} />
        ))}
      </div>
    </div>
  );
}
