import React from 'react';
import { Briefcase, MapPin, CheckCircle2, ChevronRight, Wrench } from 'lucide-react';
import { WORK_EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest font-mono block mb-1">
            04 // Professional Background
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f172a] uppercase tracking-tight font-mono">
            Mechanical Design Experience
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l-2 border-[#3b82f6] ml-4 sm:ml-6 space-y-8 pl-6 sm:pl-8">
          {WORK_EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-4 border-[#3b82f6] shadow-sm" />

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 hover:border-[#3b82f6] transition-colors">
                {/* Role, Domain & Location Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
                  <div>
                    <h3 className="font-mono text-lg font-bold text-[#0f172a]">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-[#3b82f6] flex items-center gap-2 mt-0.5">
                      <span>{exp.company}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 text-xs font-normal flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded border border-slate-200">
                    <Briefcase className="w-3.5 h-3.5 text-[#3b82f6]" />
                    <span className="font-bold">{exp.period}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-slate-600 font-sans leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Key Responsibilities */}
                <div className="mb-5 space-y-2">
                  <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Core Technical Responsibilities:
                  </h4>
                  <ul className="space-y-1.5">
                    {exp.keyResponsibilities.map((resp, i) => (
                      <li key={i} className="text-xs text-slate-700 font-sans flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-[#3b82f6] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Engineering Deliverables */}
                <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 mb-5 space-y-2">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#0f172a] uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                    Engineering Deliverables & Focus Areas:
                  </div>
                  <ul className="space-y-1.5">
                    {exp.keyAchievements.map((ach, i) => (
                      <li key={i} className="text-xs text-slate-700 font-sans flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="font-medium">{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools & CAD Badges */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase mr-1">Tools & Competencies:</span>
                  {exp.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] font-mono text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
