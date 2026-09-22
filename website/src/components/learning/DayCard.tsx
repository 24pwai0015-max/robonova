import React from 'react';
import { Card } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { TechTag } from '@/components/ui/TechTag';
import { LearningDay } from '@/data/learning';

interface DayCardProps {
  day: LearningDay;
}

export function DayCard({ day }: DayCardProps) {
  const isUpcoming = day.status === 'upcoming';
  
  return (
    <Card 
      padding="sm" 
      hoverEffect={!isUpcoming} 
      className={`h-full flex flex-col ${isUpcoming ? 'opacity-50' : 'opacity-100'}`}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-[#f0f0f5] font-semibold text-lg leading-tight">{day.title}</h4>
        <StatusIndicator status={day.status} />
      </div>
      
      <p className="text-[#8888a0] text-sm mb-4 flex-grow">
        {day.description}
      </p>
      
      {day.roboNovaApplication && (
        <div className="bg-[#141812] border border-[#9ec644]/30 rounded p-2.5 mb-4 shadow-[0_0_10px_rgba(158,198,68,0.06)]">
          <span className="text-[#9ec644] text-xs font-mono uppercase block mb-1 font-semibold">RoboNova Application</span>
          <p className="text-[#f2f5ef] text-sm">{day.roboNovaApplication}</p>
        </div>
      )}
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {day.topics.map((topic, index) => (
          <TechTag key={index} label={topic} />
        ))}
      </div>
    </Card>
  );
}
