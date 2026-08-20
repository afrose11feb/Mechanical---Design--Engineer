import React from 'react';
import { X, Printer, FileText, MapPin, GraduationCap, Layers, Wrench, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white border border-slate-300 rounded-xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-[#3b82f6] px-6 py-4 bg-[#0f172a] text-white">
          <div className="flex items-center gap-2 font-mono text-sm font-bold">
            <FileText className="w-4 h-4 text-[#3b82f6]" />
            <span>MECHANICAL_DESIGN_ENGINEER_PROFILE.PDF</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 text-xs font-mono font-bold uppercase bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Content */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-white text-[#1e293b] font-sans space-y-6 print:p-0">
          {/* Top Header */}
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-mono text-2xl sm:text-3xl font-black text-[#0f172a]">
                  {PERSONAL_INFO.title}
                </h1>
                <p className="font-mono text-[#3b82f6] font-bold text-sm sm:text-base mt-1">
                  Creo • AutoCAD • SolidWorks
                </p>
              </div>
              <div className="text-right font-mono text-xs text-slate-500 space-y-0.5">
                <div className="flex items-center justify-end gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#3b82f6]" />
                  <span className="font-semibold text-slate-700">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-sans mt-3 leading-relaxed">
              Mechanical Design Engineer with an <strong>M.Tech in Mechanical Engineering</strong>, based in <strong>Hyderabad, Telangana, India</strong>. Specialized in mechanical product design, 3D CAD modelling, 2D manufacturing drawings, sheet metal design, mechanical assemblies, and design for manufacturing.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f172a] border-b border-slate-200 pb-1 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#3b82f6]" />
              EDUCATION
            </h3>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-mono text-sm font-bold text-[#0f172a]">
                M.Tech in Mechanical Engineering
              </div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">
                {PERSONAL_INFO.location}
              </div>
            </div>
          </div>

          {/* Software Proficiencies */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f172a] border-b border-slate-200 pb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#3b82f6]" />
              SOFTWARE PROFICIENCIES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 bg-slate-50 rounded border border-slate-200">
                <div className="font-bold text-[#0f172a] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                  Creo
                </div>
                <div className="text-slate-600 font-sans text-[11px] mt-1">
                  3D CAD modelling, assemblies, sheet metal design & drawings
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-200">
                <div className="font-bold text-[#0f172a] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                  AutoCAD
                </div>
                <div className="text-slate-600 font-sans text-[11px] mt-1">
                  2D manufacturing drawings, fabrication drafting & layouts
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-200">
                <div className="font-bold text-[#0f172a] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6]" />
                  SolidWorks
                </div>
                <div className="text-slate-600 font-sans text-[11px] mt-1">
                  3D solid modelling, assemblies, sheet metal & drawing detailing
                </div>
              </div>
            </div>
          </div>

          {/* Areas of Expertise */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0f172a] border-b border-slate-200 pb-1 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-[#3b82f6]" />
              AREAS OF EXPERTISE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
              {PERSONAL_INFO.expertiseList.map((expertise) => (
                <div
                  key={expertise}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded flex items-center justify-between"
                >
                  <span className="font-bold text-[#0f172a] capitalize">{expertise}</span>
                  <span className="text-[10px] text-[#3b82f6] font-bold bg-blue-50 px-2 py-0.5 rounded">
                    Core
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3.5 bg-slate-50">
          <span className="font-mono text-xs text-slate-500">
            {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono font-bold uppercase bg-[#0f172a] hover:bg-[#1e293b] text-white rounded transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
