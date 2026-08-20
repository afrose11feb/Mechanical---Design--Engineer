import React from 'react';
import { GraduationCap, CheckCircle2, Layers, Wrench, FileText, Cpu, MapPin, Box, Cog, Component } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const areasOfExpertise = [
    {
      title: "Mechanical Product Design",
      icon: Box,
      description: "Developing robust mechanical products and functional components from concept through detail design."
    },
    {
      title: "3D CAD Modelling",
      icon: Layers,
      description: "Creating precise parametric 3D CAD models, solid parts, and complex geometries in Creo and SolidWorks."
    },
    {
      title: "2D Manufacturing Drawings",
      icon: FileText,
      description: "Generating detailed, production-ready 2D manufacturing drawings with dimensions, section views, and tolerances in AutoCAD."
    },
    {
      title: "Sheet Metal Design",
      icon: Wrench,
      description: "Designing sheet metal parts and enclosures with accurate bend calculations, corner reliefs, and flat patterns."
    },
    {
      title: "Mechanical Assemblies",
      icon: Component,
      description: "Building multi-part mechanical assemblies with proper mating constraints, alignment, and fit checks."
    },
    {
      title: "Design for Manufacturing",
      icon: Cpu,
      description: "Applying DFM principles to ensure components are optimized for fabrication, machining, and cost-effective production."
    }
  ];

  return (
    <section id="about" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest font-mono block mb-1">
            02 // Professional Profile
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f172a] uppercase tracking-tight font-mono">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Cols: Concise Bio & Expertise Pillars */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Bio Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-base sm:text-lg font-bold text-[#0f172a] font-mono flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded bg-[#3b82f6]" />
                  Mechanical Design Engineer
                </h3>
                <div className="flex items-center gap-1 text-xs font-mono text-slate-500 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-[#3b82f6]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-sans">
                I am a <strong>Mechanical Design Engineer</strong> based in <strong>Hyderabad, Telangana, India</strong>, holding an <strong>M.Tech in Mechanical Engineering</strong>.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                My engineering focus centers on <strong>mechanical product design</strong>, <strong>3D CAD modelling</strong>, <strong>2D manufacturing drawings</strong>, <strong>sheet metal design</strong>, <strong>mechanical assemblies</strong>, and <strong>design for manufacturing (DFM)</strong>. I utilize industry-standard CAD software including <strong>Creo</strong>, <strong>AutoCAD</strong>, and <strong>SolidWorks</strong> to deliver accurate models, structured assemblies, and production-ready drawings.
              </p>

              {/* Software Quick Badges */}
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mb-2">
                  Software Proficiency
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs font-mono text-center">
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded font-bold text-[#0f172a] flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                    Creo
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded font-bold text-[#0f172a] flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                    AutoCAD
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded font-bold text-[#0f172a] flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                    SolidWorks
                  </div>
                </div>
              </div>
            </div>

            {/* Areas of Expertise Grid */}
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-3 flex items-center gap-1.5">
                <Cog className="w-4 h-4 text-[#3b82f6]" />
                Areas of Expertise
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {areasOfExpertise.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:border-[#3b82f6] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="p-1.5 rounded bg-blue-50 text-[#3b82f6]">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h4 className="font-mono text-xs font-bold text-[#0f172a]">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Education, Location & Core Profile Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-4">
                <GraduationCap className="w-4 h-4 text-[#3b82f6]" />
                Education
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-1.5">
                <div className="inline-block px-2 py-0.5 bg-blue-50 text-[#3b82f6] text-[10px] font-mono font-bold rounded">
                  Postgraduate Degree
                </div>
                <h4 className="font-mono text-sm font-bold text-[#0f172a]">
                  M.Tech in Mechanical Engineering
                </h4>
                <div className="text-xs text-slate-600 font-sans flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>

            {/* Core Competencies Checklist */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-4 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#3b82f6]" />
                Engineering Capabilities
              </div>

              <div className="space-y-2 text-xs font-mono">
                {PERSONAL_INFO.expertiseList.map((exp) => (
                  <div
                    key={exp}
                    className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-between"
                  >
                    <span className="font-semibold text-[#0f172a] capitalize">{exp}</span>
                    <span className="text-[10px] text-[#3b82f6] font-bold bg-blue-50 px-2 py-0.5 rounded">
                      Core
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Summary Card */}
            <div className="bg-[#0f172a] rounded-xl shadow-sm border border-slate-800 p-6 text-white space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#3b82f6] uppercase tracking-wider font-mono">
                <MapPin className="w-4 h-4" />
                <span>Location & Availability</span>
              </div>
              <div className="font-mono text-sm font-bold text-white">
                Hyderabad, Telangana, India
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Available for Mechanical Design Engineering opportunities focusing on 3D CAD modelling, sheet metal design, mechanical assemblies, and 2D manufacturing drawings in Creo, AutoCAD, and SolidWorks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
