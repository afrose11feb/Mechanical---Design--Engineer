import React, { useState } from 'react';
import { ArrowRight, Layers, Eye } from 'lucide-react';
import { Project } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { CadPlaceholderImage } from './CadPlaceholderImage';

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest font-mono block mb-1">
              05 // Engineering Projects
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0f172a] uppercase tracking-tight font-mono">
              Projects
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>4 Engineering Project Portfolios</span>
          </div>
        </div>

        {/* Projects 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:border-[#3b82f6] hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* CAD Blueprint Schematic Placeholder Image */}
                <div className="relative h-52 overflow-hidden bg-[#0b1329]">
                  <CadPlaceholderImage
                    type={project.placeholderType}
                    title={project.title}
                  />

                  {/* Software Badges on Top Left */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-20">
                    {project.software.map((sw) => (
                      <span
                        key={sw}
                        className="px-2.5 py-0.5 text-[11px] font-mono font-bold bg-[#0f172a]/90 text-white rounded border border-slate-700/60 shadow"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>

                  {/* Top Right Tag */}
                  <span className="absolute top-3 right-3 text-[10px] font-mono font-bold text-white bg-[#3b82f6] px-2 py-0.5 rounded shadow z-20">
                    CAD PROJECT
                  </span>
                </div>

                {/* Content Section */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-mono text-lg font-bold text-[#0f172a] group-hover:text-[#3b82f6] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    {project.description}
                  </p>

                  {/* Software Used Summary */}
                  <div className="pt-2 flex items-center gap-2 text-xs font-mono text-slate-500">
                    <Layers className="w-3.5 h-3.5 text-[#3b82f6]" />
                    <span className="font-bold text-slate-700">Software used:</span>
                    <span>{project.software.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Action Button: View Project */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setActiveProject(project)}
                  className="w-full py-3 px-4 text-xs font-mono font-bold uppercase text-white bg-[#0f172a] hover:bg-[#3b82f6] rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Project</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
