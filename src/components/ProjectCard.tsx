import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { SafeImage } from './SafeImage';

const PROJECT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProjectCardProps {
  project: ProjectItem;
  isDimmed?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isDimmed = false,
  onSelect,
}) => {
  return (
    <motion.article
      layoutId={`project-shell-${project.id}`}
      initial={false}
      animate={{
        opacity: isDimmed ? 0.16 : 1,
        scale: isDimmed ? 0.96 : 1,
      }}
      whileHover={isDimmed ? undefined : { y: -4 }}
      transition={{
        layout: { duration: 0.56, ease: PROJECT_EASE },
        opacity: { duration: 0.28, ease: PROJECT_EASE },
        scale: { duration: 0.28, ease: PROJECT_EASE },
        y: { duration: 0.24, ease: PROJECT_EASE },
      }}
      style={{ borderRadius: 4 }}
      className="group relative bg-[#FFFFFF] border border-[#DAD5CF] overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(32,37,43,0.05)] hover:shadow-[0_14px_30px_rgba(32,37,43,0.1)] hover:border-[#B18A45] transition-[box-shadow,border-color] duration-300"
    >
      <motion.div
        layoutId={`project-image-${project.id}`}
        transition={{ layout: { duration: 0.56, ease: PROJECT_EASE } }}
        className="relative aspect-[4/3] overflow-hidden bg-[#20252B]"
      >
        <SafeImage
          src={project.image}
          alt={`${project.title} — ${project.location}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#20252B]/65 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-white/95">
          <span>Illustrative Demo Project</span>
          {project.poolSubcategory && <span>{project.poolSubcategory}</span>}
        </div>
      </motion.div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#58616B]">
          <span className="font-medium text-[#701B38]">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
            <span>{project.location}</span>
          </span>
        </div>

        <h3 className="mt-2 font-serif text-xl font-semibold text-[#20252B] leading-snug">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm text-[#58616B] leading-relaxed flex-1">
          {project.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-[#DAD5CF]/70">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="min-h-[44px] w-full inline-flex items-center justify-between px-4 py-2 bg-[#F5F2EE] text-[#20252B] text-xs sm:text-sm font-semibold rounded-sm border border-[#DAD5CF] group-hover:bg-[#701B38] group-hover:text-white group-hover:border-[#701B38] transition-colors after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701B38]"
          >
            <span>View Project Details</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};
