import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { JourneyStage } from '@/data/journey';

interface TimelineNodeProps {
  stage: JourneyStage;
  index: number;
  position: 'left' | 'right';
}

export function TimelineNode({ stage, index, position }: TimelineNodeProps) {
  const isCompleted = stage.status === 'completed';
  const isCurrent = stage.status === 'current';
  const isUpcoming = stage.status === 'upcoming';

  const titleColor = isCompleted
    ? 'text-[#9ec644]'
    : isCurrent
    ? 'text-[#ffffff]'
    : 'text-[#8f9e87]';

  const opacityClass = isUpcoming ? 'opacity-50' : 'opacity-100';

  return (
    <div 
      className={`relative flex w-full my-8 md:my-0 items-center justify-between md:justify-normal animate-slide-up ${opacityClass}`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Desktop layout uses alternating left/right. Mobile is all left-aligned. */}
      
      {/* LEFT SIDE (Desktop) */}
      <div className={`hidden md:block w-5/12 ${position === 'left' ? 'text-right pr-8' : 'invisible'}`}>
        {position === 'left' && <NodeCard stage={stage} titleColor={titleColor} isCurrent={isCurrent} align="right" />}
      </div>

      {/* CENTER LINE CONNECTOR (Without circular dots) */}
      <div className="absolute left-4 md:left-1/2 flex items-center justify-center transform -translate-x-1/2 z-10 w-8 h-8 pointer-events-none">
        {/* Subtle horizontal connector tick to the card */}
        <div className={`hidden md:block absolute h-[1px] w-6 ${isCompleted || isCurrent ? 'bg-[#9ec644]/40' : 'bg-[#283424]'} 
          ${position === 'left' ? 'right-1/2' : 'left-1/2'}`} 
        />
      </div>

      {/* RIGHT SIDE (Desktop) & ONLY SIDE (Mobile) */}
      <div className={`w-full pl-12 md:pl-8 md:w-5/12 ${position === 'right' || true /* mobile always visible here */ ? 'block' : 'hidden md:block invisible'}`}>
        {(position === 'right' || true) && (
          <div className={`${position === 'left' ? 'md:hidden' : ''}`}>
            <NodeCard stage={stage} titleColor={titleColor} isCurrent={isCurrent} align="left" />
          </div>
        )}
      </div>
    </div>
  );
}

function NodeCard({ stage, titleColor, isCurrent, align }: { stage: JourneyStage, titleColor: string, isCurrent: boolean, align: 'left' | 'right' }) {
  return (
    <Card 
      hover={!isCurrent && stage.status !== 'upcoming'} 
      accentBorder={isCurrent}
      className={`p-6 ${isCurrent ? 'shadow-[0_0_20px_rgba(158,198,68,0.15)] border-accent/40' : ''}`}
    >
      <div className={`flex flex-col ${align === 'right' ? 'items-end text-right' : 'items-start text-left'}`}>
        <div className="mb-4">
          <Badge 
            variant={stage.status} 
            className={stage.status === 'upcoming' ? 'opacity-70' : ''}
          >
            {stage.status === 'completed'
              ? 'COMPLETED'
              : stage.status === 'current'
              ? 'CURRENT FOCUS'
              : 'UPCOMING'}
          </Badge>
        </div>
        <h3 className={`heading-md ${titleColor} mb-2`}>{stage.title}</h3>
        <p className="text-secondary text-sm md:text-base leading-relaxed">
          {stage.description}
        </p>
      </div>
    </Card>
  );
}
