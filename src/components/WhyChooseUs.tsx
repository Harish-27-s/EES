import React from 'react';
import { Award, Compass, Clock, Handshake } from 'lucide-react';

const REASONS = [
  {
    number: '01',
    title: 'Quality Workmanship',
    description:
      'Disciplined site supervision, clean material detailing, and attention to structural and finishing standards on every package.',
    icon: Award,
  },
  {
    number: '02',
    title: 'Technical Expertise',
    description:
      'Practical engineering knowledge across hydraulics, waterproofing, masonry, MEP coordination, and external pavement systems.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Reliable Execution',
    description:
      'Clear planning, trade sequencing, and dependable milestone delivery designed to keep project schedules predictable.',
    icon: Clock,
  },
  {
    number: '04',
    title: 'Client-Focused Solutions',
    description:
      'Listening carefully to site constraints and operational goals so each specification fits the property and budget.',
    icon: Handshake,
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {REASONS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="bg-[#FFFFFF] border border-[#DAD5CF] p-6 rounded-sm transition-colors duration-200 hover:border-[#B18A45]"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-11 h-11 rounded-sm bg-[#F5F2EE] border border-[#DAD5CF] flex items-center justify-center text-[#701B38]">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold tracking-widest text-[#B18A45] tabular-nums">
                {item.number}
              </span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#20252B]">{item.title}</h3>
            <p className="mt-2.5 text-sm text-[#58616B] leading-relaxed">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
};
