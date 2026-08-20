import React from 'react';
import { ArrowRight, Box, FileDown, Layers, Wrench, FileText, MapPin, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const coreCompetencies = [
    'Creo',
    'AutoCAD',
    'SolidWorks',
    'Mechanical Product Design',
    '3D CAD Modelling',
    '2D Manufacturing Drawings',
    'Sheet Metal Design',
    'Mechanical Assemblies',
    'Design for Manufacturing'
  ];

  return (
    <section id="home" className="pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Card Container */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-10 lg:p-12 mb-6">
          <div className="max-w-4xl">
            {/* Sub-header badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#3b82f6] border border-blue-100 rounded text-xs font-bold font-mono uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
              {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0f172a] tracking-tight leading-tight mb-4 font-mono">
              MECHANICAL DESIGN<br />
              <span className="text-[#3b82f6]">ENGINEERING PORTFOLIO.</span>
            </h1>

            {/* Subtitle / Bio */}
            <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed max-w-3xl font-sans">
              Mechanical Design Engineer with an <strong>M.Tech in Mechanical Engineering</strong>, specializing in mechanical product design, 3D CAD modelling, 2D manufacturing drawings, sheet metal design, mechanical assemblies, and design for manufacturing using <strong>Creo</strong>, <strong>AutoCAD</strong>, and <strong>SolidWorks</strong>.
            </p>

            {/* Core Competencies Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {coreCompetencies.map((comp) => (
                <span
                  key={comp}
                  className="px-3 py-1 bg-slate-50 border border-slate-200 text-xs font-semibold font-mono text-[#0f172a] rounded"
                >
                  {comp}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="bg-[#0f172a] text-white hover:bg-[#1e293b] px-6 py-3 text-xs font-bold font-mono uppercase rounded transition flex items-center gap-2 shadow-sm"
              >
                <span>About Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#projects"
                className="bg-[#3b82f6] text-white hover:bg-blue-600 px-6 py-3 text-xs font-bold font-mono uppercase rounded transition flex items-center gap-2 shadow-sm"
              >
                <Box className="w-3.5 h-3.5" />
                <span>View Projects</span>
              </a>

              <button
                onClick={onOpenResume}
                className="border-2 border-[#0f172a] text-[#0f172a] hover:bg-slate-50 px-6 py-3 text-xs font-bold font-mono uppercase rounded transition flex items-center gap-2 cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>View CV / Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Technical Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase font-mono mb-1">
                <Layers className="w-4 h-4 text-[#3b82f6]" />
                <span>CAD Software</span>
              </div>
              <div className="text-lg font-bold text-[#0f172a] font-mono mt-2">
                Creo • AutoCAD • SolidWorks
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-sans">
              3D CAD modelling, assemblies & 2D drafting
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase font-mono mb-1">
                <Wrench className="w-4 h-4 text-[#3b82f6]" />
                <span>Core Expertise</span>
              </div>
              <div className="text-lg font-bold text-[#3b82f6] font-mono mt-2">
                Sheet Metal & Assemblies
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-sans">
              Product design & design for manufacturing
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase font-mono mb-1">
                <GraduationCap className="w-4 h-4 text-emerald-600" />
                <span>Education</span>
              </div>
              <div className="text-base font-bold text-emerald-700 font-mono mt-2 leading-tight">
                M.Tech in Mechanical Engineering
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-sans">
              Advanced mechanical engineering qualifications
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase font-mono mb-1">
                <MapPin className="w-4 h-4 text-[#0f172a]" />
                <span>Location</span>
              </div>
              <div className="text-lg font-bold text-[#0f172a] font-mono mt-2">
                Hyderabad, India
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 font-sans">
              Hyderabad, Telangana, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
