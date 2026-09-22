'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { DayCard } from './DayCard';
import { LearningWeek } from '@/data/learning';

interface WeekAccordionProps {
  week: LearningWeek;
}

export function WeekAccordion({ week }: WeekAccordionProps) {
  // Default expanded if current week
  const [isExpanded, setIsExpanded] = useState(week.status === 'current');

  return (
    <div className="bg-[#111118]/80 backdrop-blur-md border border-[#1e1e2e] rounded-xl overflow-hidden mb-4 transition-all duration-300">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 md:p-6 text-left hover:bg-[#1a1a24] transition-colors focus:outline-none"
      >
        <div className="flex items-center space-x-4">
          <h3 className="text-xl font-bold text-[#f0f0f5] tracking-tight">{week.title}</h3>
          <Badge variant={week.status}>
            {week.status.toUpperCase()}
          </Badge>
        </div>
        <div className={`transform transition-transform duration-300 text-[#8888a0] ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </div>
      </button>
      
      <div 
        className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="p-4 md:p-6 pt-0 border-t border-[#1e1e2e]/50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {week.days.map((day) => (
              <DayCard key={day.id} day={day} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
