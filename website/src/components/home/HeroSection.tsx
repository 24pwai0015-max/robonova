'use client';

import { RobotShowcase3D } from './RobotShowcase3D';
import { RobotCanvas } from './RobotCanvas';

export function HeroSection() {
  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden">
      {/* Background Amber-Black Tesla Robotic Micro-Fleet */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-75">
        <RobotCanvas />
      </div>
      <RobotShowcase3D />
    </div>
  );
}

