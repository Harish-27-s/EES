import React, { useMemo, useState } from 'react';
import { Info, Quote } from 'lucide-react';
import {
  ILLUSTRATIVE_CLIENT_SCENARIOS,
  POOL_SUBCATEGORIES,
  PoolSubcategory,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../data/projects';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenQuote: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Swimming Pool Projects',
  'Civil Works',
  'Pavement & External Works',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onSelectProject,
  onOpenQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [selectedPoolSub, setSelectedPoolSub] = useState<PoolSubcategory>('All Pool Types');

  const showPoolSubfilters =
    selectedCategory === 'All Projects' || selectedCategory === 'Swimming Pool Projects';

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (selectedCategory !== 'All Projects' && project.category !== selectedCategory) {
        return false;
      }
      if (
        showPoolSubfilters &&
        selectedPoolSub !== 'All Pool Types' &&
        project.category === 'Swimming Pool Projects'
      ) {
        return project.poolSubcategory === selectedPoolSub;
      }
      if (
        selectedCategory === 'All Projects' &&
        selectedPoolSub !== 'All Pool Types' &&
        project.category !== 'Swimming Pool Projects'
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedPoolSub, showPoolSubfilters]);

  const handleCategoryClick = (category: ProjectCategory) => {
    setSelectedCategory(category);
    if (category !== 'Swimming Pool Projects' && category !== 'All Projects') {
      setSelectedPoolSub('All Pool Types');
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#20252B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/project_villa_pool_1797582646175.jpg"
            alt="Private villa swimming pool and travertine terrace showcase"
            loading="eager"
            className="w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#20252B]/95 via-[#701B38]/65 to-[#20252B]/80"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D7B472] mb-3">
            Illustrative Engineering Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            Illustrative Projects Across the UAE
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Explore representative project concepts spanning villa and resort swimming pools, civil
            subcontracting works, and interlocking external paving.
          </p>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="py-12 sm:py-16 bg-[#F5F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 p-4 bg-[#FFFFFF] border border-[#B18A45]/60 rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#20252B] leading-relaxed">
              <strong>Illustrative Demo Content:</strong> All project profiles and architectural
              imagery below are illustrative demo examples showcasing EES capabilities across
              divisions rather than completed project records.
            </p>
          </div>

          {/* Primary Category Filter Tabs */}
          <div className="space-y-4 mb-10">
            <div
              role="group"
              aria-label="Filter projects by engineering division"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#701B38] text-white border-[#701B38]'
                        : 'bg-[#FFFFFF] text-[#20252B] border-[#DAD5CF] hover:border-[#701B38] hover:text-[#701B38]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Swimming Pool Subcategories */}
            {showPoolSubfilters && (
              <div
                role="group"
                aria-label="Filter swimming pool projects by subcategory"
                className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DAD5CF]"
              >
                <span className="text-xs font-semibold text-[#58616B] mr-1">Pool Focus:</span>
                {POOL_SUBCATEGORIES.map((sub) => {
                  const active = selectedPoolSub === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedPoolSub(sub)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#20252B] text-white border-[#20252B]'
                          : 'bg-[#FFFFFF] text-[#58616B] border-[#DAD5CF] hover:text-[#20252B] hover:border-[#B18A45]'
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mb-5 text-xs text-[#58616B] tabular-nums">
            Showing {filteredProjects.length} illustrative demo{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
            ))}
          </div>
        </div>
      </section>

      {/* Clearly Labelled Illustrative Testimonials / Scenarios */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-t border-[#DAD5CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              kicker="Illustrative Example Scenarios"
              title="How Clients Engage With EES"
              description="The scenarios below are illustrative demonstration examples showing typical multi-division workflows—not verified customer reviews."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ILLUSTRATIVE_CLIENT_SCENARIOS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#F5F2EE] border border-[#DAD5CF] p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-5 h-5 text-[#B18A45] mb-3" aria-hidden="true" />
                  <p className="text-sm text-[#20252B] leading-relaxed">“{item.quote}”</p>
                </div>
                <footer className="mt-5 pt-4 border-t border-[#DAD5CF] text-xs text-[#58616B]">
                  <div className="font-semibold text-[#701B38]">{item.division}</div>
                  <div className="mt-0.5">{item.attribution}</div>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onOpenQuote}
              className="min-h-[48px] px-7 py-3 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
            >
              Discuss Your Project Requirements
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
