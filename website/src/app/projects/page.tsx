import React from 'react';
import { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectGrid } from '@/components/projects/ProjectGrid';

export const metadata: Metadata = {
  title: 'Projects — RoboNova',
  description: 'Robotics and AI projects built from first principles.',
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-16 animate-fade-in">
          <SectionHeader 
            eyebrow="PROJECTS" 
            title="Projects" 
            description="A collection of hardware and software projects focused on artificial intelligence, robotics, and automation. Building intelligence from the ground up."
            align="left"
          />
        </div>

        <div className="animate-slide-up">
          <ProjectGrid />
        </div>
        
        <div className="mt-20 text-center animate-fade-in" style={{ animationDelay: '300ms' }}>
          <div className="inline-flex items-center justify-center p-1 rounded-full bg-[#141812] border border-[#283424] mb-4">
            <span className="flex h-2 w-2 relative mx-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9ec644] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9ec644] shadow-[0_0_6px_#9ec644]"></span>
            </span>
            <span className="text-[#c5d0bf] text-sm px-2 pr-4 font-mono">MORE PROJECTS IN DEVELOPMENT</span>
          </div>
          <p className="text-[#8f9e87] max-w-md mx-auto">
            Continuously researching and building. Check the Learning Lab to see what is currently being studied.
          </p>
        </div>
      </div>
    </main>
  );
}
