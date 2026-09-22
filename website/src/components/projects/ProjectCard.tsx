import React from 'react';
import { Card } from '@/components/ui/Card';
import { TechTag } from '@/components/ui/TechTag';
import { Project } from '@/data/projects';
import { ProjectStatusBadge } from './ProjectStatusBadge';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isPlanned = project.status === 'planned';

  if (isPlanned) {
    return (
      <Card 
        hoverEffect={true}
        className="h-full flex flex-col justify-between"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[#9ec644] text-xs font-mono uppercase tracking-wider mb-2 block font-semibold">
              {project.category}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-[#ffffff]">{project.title}</h3>
          </div>
          <ProjectStatusBadge status={project.status} />
        </div>
      </Card>
    );
  }

  return (
    <Card 
      hoverEffect={true}
      className="h-full flex flex-col relative"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="text-[#9ec644] text-xs font-mono uppercase tracking-wider mb-2 block font-semibold">
            {project.category}
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-[#ffffff]">{project.title}</h3>
        </div>
        <ProjectStatusBadge status={project.status} />
      </div>
      
      <p className="text-[#c5d0bf] text-sm md:text-base mb-6 flex-grow">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.map((tech, index) => (
          <TechTag key={index} label={tech} />
        ))}
      </div>
      
      <div className="flex items-center space-x-4 mt-auto pt-4 border-t border-[#283424]">
        {project.githubUrl ? (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#f2f5ef] hover:text-[#9ec644] transition-colors flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            Source
          </a>
        ) : null}
        
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#f2f5ef] hover:text-[#9ec644] transition-colors flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Demo
          </a>
        )}
      </div>
    </Card>
  );
}
