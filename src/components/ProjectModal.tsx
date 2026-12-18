import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MapPin, Check, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { DivisionId } from '../data/services';
import { SafeImage } from './SafeImage';

const PROJECT_MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onEnquire: (divisionId: DivisionId, serviceName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onEnquire }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const activeMedia = project
    ? (project.gallery[activeIndex] ?? {
        image: project.image,
        caption: project.title,
      })
    : null;

  return (
    <AnimatePresence>
      {project && activeMedia && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: PROJECT_MODAL_EASE }}
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-[#20252B]/65"
          />

          <motion.div
            key={`project-modal-${project.id}`}
            layoutId={`project-shell-${project.id}`}
            transition={{ layout: { duration: 0.56, ease: PROJECT_MODAL_EASE } }}
            style={{ borderRadius: 4 }}
            className="relative z-10 bg-[#FFFFFF] w-full sm:max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto border border-[#DAD5CF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#FFFFFF] border-b border-[#DAD5CF]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#701B38] truncate">
                  Illustrative Demo Project · {project.category}
                </p>
                <h2
                  id="project-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#20252B] truncate"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-11 h-11 shrink-0 inline-flex items-center justify-center border border-[#DAD5CF] rounded-sm text-[#20252B] hover:text-[#701B38] hover:border-[#701B38] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Large image viewer morphing from card thumbnail */}
              <div>
                <motion.div
                  layoutId={`project-image-${project.id}`}
                  transition={{ layout: { duration: 0.56, ease: PROJECT_MODAL_EASE } }}
                  className="aspect-[16/9] w-full overflow-hidden bg-[#20252B] rounded-sm"
                >
                  <SafeImage
                    src={activeMedia.image}
                    alt={activeMedia.caption}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#58616B]">
                  <span>{activeMedia.caption}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#20252B]">
                    <MapPin className="w-3.5 h-3.5 text-[#B18A45]" aria-hidden="true" />
                    {project.location}
                  </span>
                </div>

                {project.gallery.length > 1 && (
                  <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-1">
                    {project.gallery.map((item, idx) => (
                      <button
                        key={item.caption}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View gallery image ${idx + 1}: ${item.caption}`}
                        className={`relative w-24 h-16 shrink-0 rounded-sm overflow-hidden border-2 transition-all ${
                          idx === activeIndex
                            ? 'border-[#701B38]'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.caption}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Overview & Specs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, delay: 0.16, ease: PROJECT_MODAL_EASE }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2 border-t border-[#DAD5CF]">
                  <div className="lg:col-span-2 space-y-5">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#20252B]">
                        Project Overview
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#58616B] leading-relaxed">
                        {project.overview}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#20252B]">
                        Scope of Work
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#20252B]">
                        {project.scopeOfWork.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="w-4 h-4 text-[#B18A45] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[#F5F2EE] border border-[#DAD5CF] p-5 rounded-sm flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#20252B]">
                        Illustrative Specifications
                      </h3>
                      <dl className="mt-4 space-y-3 text-sm">
                        {project.specifications.map((spec) => (
                          <div key={spec.label} className="border-b border-[#DAD5CF]/80 pb-2">
                            <dt className="text-xs text-[#58616B]">{spec.label}</dt>
                            <dd className="font-medium text-[#20252B] mt-0.5">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onEnquire(project.divisionId, `${project.category} (${project.title})`);
                      }}
                      className="mt-6 w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
                    >
                      <span>Enquire About Similar Scope</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#58616B] pt-2 border-t border-[#DAD5CF]">
                  Notice: This project entry is presented as an illustrative sample showcase for
                  demonstration purposes and does not claim completed project history.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
