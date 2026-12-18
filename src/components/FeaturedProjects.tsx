import React from 'react';
import { PROJECTS, ProjectItem } from '../data/projects';
import { ProjectCard } from './ProjectCard';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const featured = PROJECTS.filter((p) => p.featuredOnHome).slice(0, 6);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featured.map((project) => (
        <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
      ))}
    </div>
  );
};
