import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PhaseCard } from '@/components/learning/PhaseCard';
import { learningPlan } from '@/data/learning';

export const metadata: Metadata = {
  title: 'Learning Lab — RoboNova',
  description: 'A structured learning journey from first principles to advanced robotics and AI.',
};

export default function LearningLabPage() {
  // Calculate stats
  const totalPhases = learningPlan.length;
  let totalWeeks = 0;
  let completedDays = 0;
  let totalDays = 0;
  let currentDayTitle = 'None';

  learningPlan.forEach(phase => {
    totalWeeks += phase.weeks.length;
    phase.weeks.forEach(week => {
      totalDays += week.days.length;
      week.days.forEach(day => {
        if (day.status === 'completed') completedDays++;
        if (day.status === 'current') currentDayTitle = day.title;
      });
    });
  });

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-16 animate-fade-in">
          <SectionHeader 
            eyebrow="LEARNING LAB" 
            title="Learning Lab" 
            description="A rigorous, structured journey from first principles to advanced robotics and AI. Documenting every step of the process to build intelligent machines from scratch."
            align="left"
          />
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 animate-slide-up">
          <div className="bg-[#111118]/80 backdrop-blur-md border border-[#1e1e2e] rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-[#f0f0f5] mb-1">{totalPhases}</div>
            <div className="text-xs font-mono text-[#8888a0] uppercase tracking-wider">Total Phases</div>
          </div>
          <div className="bg-[#141812]/85 backdrop-blur-md border border-[#283424] rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-[#ffffff] mb-1">{totalWeeks}</div>
            <div className="text-xs font-mono text-[#8f9e87] uppercase tracking-wider">Total Weeks</div>
          </div>
          <div className="bg-[#141812]/85 backdrop-blur-md border border-[#283424] rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-[#9ec644] mb-1">{completedDays}/{totalDays}</div>
            <div className="text-xs font-mono text-[#8f9e87] uppercase tracking-wider">Days Completed</div>
          </div>
          <div className="bg-[#141812]/85 backdrop-blur-md border border-[#9ec644]/30 rounded-lg p-4 text-center flex flex-col justify-center relative overflow-hidden shadow-[0_0_15px_rgba(158,198,68,0.08)]">
             <div className="absolute top-0 right-0 p-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9ec644] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9ec644] shadow-[0_0_6px_#9ec644]"></span>
                </span>
             </div>
            <div className="text-sm font-bold text-[#ffffff] mb-1 truncate px-2" title={currentDayTitle}>{currentDayTitle}</div>
            <div className="text-xs font-mono text-[#9ec644] uppercase tracking-wider font-semibold">Current Focus</div>
          </div>
        </div>

        <div className="space-y-12 animate-slide-up" style={{ animationDelay: '150ms' }}>
          {learningPlan.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </div>
    </main>
  );
}
