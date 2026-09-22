import React from 'react';
import { ProjectStatus } from '@/data/projects';
import { cn } from '@/lib/utils';

export interface ProjectStatusBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  status: ProjectStatus;
}

export function ProjectStatusBadge({ status, className, ...props }: ProjectStatusBadgeProps) {
  const getStatusConfig = (status: ProjectStatus) => {
    switch (status) {
      case 'in-progress':
        return {
          label: 'IN-PROGRESS',
          style: 'border-[#9ec644]/40 bg-[#9ec644]/15 text-[#9ec644] shadow-[0_0_8px_rgba(158,198,68,0.15)]',
        };
      case 'planned':
        return {
          label: 'COMING SOON',
          style: 'border-[#283424] bg-[#182015] text-[#8f9e87]',
        };
      case 'completed':
        return {
          label: 'COMPLETED',
          style: 'border-white/40 bg-white/10 text-[#ffffff] shadow-[0_0_8px_rgba(255,255,255,0.15)]',
        };
      default:
        return {
          label: (status as string).toUpperCase(),
          style: 'border-[#283424] bg-[#182015] text-[#8f9e87]',
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <div
      className={cn(
        'px-2 py-1 rounded-[4px] text-xs font-mono border shrink-0 uppercase tracking-wider',
        config.style,
        className
      )}
      {...props}
    >
      {config.label}
    </div>
  );
}
