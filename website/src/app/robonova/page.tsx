import React from 'react';
import { Metadata } from 'next';
import { RoboNovaViewer3D } from '@/components/robonova/RoboNovaViewer3D';
import { SubsystemsExplorer } from '@/components/robonova/SubsystemsExplorer';
import { SpecsMatrix } from '@/components/robonova/SpecsMatrix';
import { CapabilitiesShowcase } from '@/components/robonova/CapabilitiesShowcase';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'RoboNova — Autonomous Humanoid AI Platform',
  description: 'Explore RoboNova, a humanoid robotics prototype engineered from first principles using Raspberry Pi, Arduino, and embedded sensors.',
};

export default function RoboNovaLandingPage() {
  return (
    <div className="min-h-screen text-[#f2f5ef] relative overflow-hidden flex flex-col">
      {/* 1. Cinematic Hero & 3D Interactive Stage */}
      <section className="relative pt-6 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Technical Header Reticle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 border-b border-[#283424] pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#9ec644] rounded-[1px] shadow-[0_0_8px_#9ec644]" />
              <span className="font-mono text-xs text-[#9ec644] uppercase tracking-[0.25em] font-semibold">
                ROBONOVA // LEARNING PROTOTYPE R&amp;D
              </span>
            </div>
            <h1 className="font-headline font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#ffffff] tracking-tight">
              RoboNova <span className="text-[#9ec644]">Prototype</span>
            </h1>
          </div>

          <p className="font-mono text-xs text-[#8f9e87] max-w-md sm:text-right leading-relaxed">
            ACTIVE LEARNING PROGRESS // WEEK 02: ELECTRONICS &amp; CIRCUITS
            <br />
            BUILT FROM FIRST PRINCIPLES WITH OPEN DOCUMENTATION
          </p>
        </div>

        {/* 3D Interactive Viewer Mount */}
        <div className="w-full mb-8">
          <RoboNovaViewer3D />
        </div>

        {/* Realistic Learning Spec Highlights Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#141812]/90 border border-[#283424] p-4 rounded-[4px] shadow-md">
            <span className="font-mono text-[10px] text-[#8f9e87] uppercase tracking-wider block">
              PRIMARY CONTROLLERS
            </span>
            <span className="font-headline font-bold text-xl sm:text-2xl text-[#ffffff]">Pi + Arduino</span>
            <span className="font-mono text-[11px] text-[#9ec644] block mt-0.5">
              Dual-Controller Architecture
            </span>
          </div>

          <div className="bg-[#141812]/90 border border-[#283424] p-4 rounded-[4px] shadow-md">
            <span className="font-mono text-[10px] text-[#8f9e87] uppercase tracking-wider block">
              PHYSICAL SCALE
            </span>
            <span className="font-headline font-bold text-xl sm:text-2xl text-[#ffffff]">2–3 ft (8–12kg)</span>
            <span className="font-mono text-[11px] text-[#9ec644] block mt-0.5">
              Desktop Prototyping Form
            </span>
          </div>

          <div className="bg-[#141812]/90 border border-[#283424] p-4 rounded-[4px] shadow-md">
            <span className="font-mono text-[10px] text-[#8f9e87] uppercase tracking-wider block">
              ACTUATION SYSTEM
            </span>
            <span className="font-headline font-bold text-xl sm:text-2xl text-[#ffffff]">Servo Kinematics</span>
            <span className="font-mono text-[11px] text-[#9ec644] block mt-0.5">
              Digital Metal-Gear Servos
            </span>
          </div>

          <div className="bg-[#141812]/90 border border-[#283424] p-4 rounded-[4px] shadow-md">
            <span className="font-mono text-[10px] text-[#8f9e87] uppercase tracking-wider block">
              CURRENT STATUS
            </span>
            <span className="font-headline font-bold text-xl sm:text-2xl text-[#ffffff]">Week 2: Hardware</span>
            <span className="font-mono text-[11px] text-[#9ec644] block mt-0.5">
              Electronic Components Phase
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-6">
        <div className="engineering-line w-full" />
      </div>

      {/* 2. Subsystems Interactive Explorer */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <ScrollReveal>
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-widest text-[#9ec644] font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#9ec644] rounded-[1px] shadow-[0_0_6px_#9ec644]" />
              MODULAR HARDWARE SUBSYSTEMS
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-4xl text-[#ffffff] mt-1">
              Building from First Principles
            </h2>
            <p className="text-[#c5d0bf] max-w-2xl text-sm sm:text-base mt-2">
              Explore the core subsystems being prototyped—from low-level motor drivers and microcontrollers to high-level vision logic.
            </p>
          </div>

          <SubsystemsExplorer />
        </ScrollReveal>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-6">
        <div className="engineering-line w-full" />
      </div>

      {/* 3. Operational Capabilities */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <ScrollReveal>
          <CapabilitiesShowcase />
        </ScrollReveal>
      </section>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-6">
        <div className="engineering-line w-full" />
      </div>

      {/* 4. Specifications Data Matrix */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <ScrollReveal>
          <SpecsMatrix />
        </ScrollReveal>
      </section>

      {/* 5. CTA Footer / Next Steps */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <ScrollReveal>
          <div className="bg-[#141812]/95 border border-[#283424] p-8 sm:p-12 rounded-lg text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-[#9ec644]/5 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#9ec644] font-semibold">
                TRANSPARENT ENGINEERING LOGS
              </span>
              <h2 className="font-headline font-bold text-3xl sm:text-4xl text-[#ffffff]">
                Follow the Build from Scratch
              </h2>
              <p className="text-[#c5d0bf] text-sm sm:text-base leading-relaxed">
                Every circuit experiment, schematic, code commit, and motor test is documented openly across the 100-Day Journey.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Button href="/journey" variant="primary" size="lg">
                  EXPLORE 100-DAY JOURNEY
                </Button>
                <Button href="/learning-lab" variant="secondary" size="lg">
                  LEARNING LAB
                </Button>
                <Button href="/" variant="secondary" size="lg">
                  RETURN TO LAB HUB
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
