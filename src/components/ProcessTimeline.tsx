import React from 'react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description: 'Understanding project goals, site location, division scope, and target timelines.',
  },
  {
    step: '02',
    title: 'Site Assessment',
    description: 'Reviewing access, levels, utility interfaces, and technical site conditions.',
  },
  {
    step: '03',
    title: 'Planning & Proposal',
    description: 'Preparing clear scope breakdowns, technical specifications, and commercial terms.',
  },
  {
    step: '04',
    title: 'Execution',
    description: 'Coordinated civil, MEP, pool, or hardscaping delivery under supervised quality checks.',
  },
  {
    step: '05',
    title: 'Testing & Handover',
    description: 'Pressure testing, commissioning verification, snag closure, and client orientation.',
  },
  {
    step: '06',
    title: 'Maintenance & Support',
    description: 'Ongoing AMC care, preventive inspections, and responsive post-handover support.',
  },
];

export const ProcessTimeline: React.FC = () => {
  return (
    <div className="relative">
      {/* Desktop horizontal connector line */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-[#DAD5CF]"
      />

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        {PROCESS_STEPS.map((item) => (
          <li
            key={item.step}
            className="relative flex lg:flex-col items-start gap-4 lg:gap-0 bg-[#FFFFFF] lg:bg-transparent p-5 lg:p-0 border border-[#DAD5CF] lg:border-0 rounded-sm"
          >
            <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-[#FFFFFF] border border-[#B18A45] flex items-center justify-center font-serif text-base font-semibold text-[#701B38] tabular-nums">
              {item.step}
            </div>
            <div className="lg:mt-4">
              <h3 className="font-serif text-lg font-semibold text-[#20252B]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[#58616B] leading-relaxed">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
