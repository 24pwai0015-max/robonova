'use client';

import React from 'react';
import { journeyStages } from '@/data/journey';
import { TimelineNode } from './TimelineNode';

export function Timeline() {
  return (
    <div className="relative container-width py-16">
      {/* Center Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 transform -translate-x-1/2 w-[1px] engineering-line-vertical z-0" />
      
      <div className="relative z-10 flex flex-col md:space-y-12">
        {journeyStages.map((stage, index) => (
          <TimelineNode 
            key={stage.id} 
            stage={stage} 
            index={index} 
            position={index % 2 === 0 ? 'left' : 'right'} 
          />
        ))}
      </div>
    </div>
  );
}
