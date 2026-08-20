import React, { useState } from 'react';
import {
  X,
  Box,
  Layers,
  CheckCircle2,
  FileText,
  Compass,
  Target,
  Cpu,
  Workflow,
  Wrench,
  GraduationCap,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { Cad3DViewer } from './Cad3DViewer';
import { CadEngineeringDiagram } from './CadEngineeringDiagrams';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'overview' | '3d-cad'>('diagram');

  if (!project) return null;

  const details = project.details;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white border border-slate-300 rounded-xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b-4 border-[#3b82f6] px-5 sm:px-6 py-4 bg-[#0f172a] text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#3b82f6] flex items-center justify-center text-white font-mono font-bold">
              <Box className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-[#38bdf8] font-bold uppercase tracking-wider">
                  CAD Portfolio Case Study
                </span>
                <span className="text-[10px] font-mono bg-blue-950/80 text-blue-300 border border-blue-700/50 px-2 py-0.2 rounded font-semibold">
                  Self-Directed Design Concept
                </span>
              </div>
              <h2 className="font-mono text-base sm:text-lg font-bold text-white">
                {project.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-mono overflow-x-auto">
          <button
            onClick={() => setActiveTab('diagram')}
            className={`px-3 py-1.5 rounded font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'diagram' ? 'bg-[#0f172a] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Engineering Blueprint Diagram
          </button>
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'overview' ? 'bg-[#0f172a] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Project Specifications & Methodology
          </button>
          <button
            onClick={() => setActiveTab('3d-cad')}
            className={`px-3 py-1.5 rounded font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === '3d-cad' ? 'bg-[#0f172a] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            Interactive 3D CAD Viewport
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-white text-[#1e293b]">
          {/* TAB 1: ENGINEERING BLUEPRINT DIAGRAM */}
          {activeTab === 'diagram' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-mono text-base font-bold text-[#0f172a]">
                    {project.title} — Engineering Blueprint
                  </h3>
                  <p className="text-xs text-slate-500 font-sans">
                    Vector-accurate CAD schematic with numbered BOM balloon callouts, GD&T, section views, and ISO 128 / ASME Y14.5 detailing.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {project.software.map((sw) => (
                    <span
                      key={sw}
                      className="px-2.5 py-1 text-xs font-mono font-bold bg-[#0f172a] text-white rounded shadow-sm"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Full Vector Engineering Diagram Component */}
              <CadEngineeringDiagram
                type={project.placeholderType}
                title={project.title}
                variant="modal"
                interactive={true}
              />

              {/* Notice Banner */}
              <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-lg flex items-start gap-3 text-xs">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-slate-700">
                  <span className="font-bold text-blue-900 block font-mono uppercase text-[11px] mb-0.5">
                    Self-Directed Engineering Design Concept
                  </span>
                  This CAD model and drafting study is an independent, non-confidential portfolio demonstration developed to showcase parametric modelling, mechanical assemblies, and DFM principles.
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DETAILED SPECIFICATIONS & METHODOLOGY */}
          {activeTab === 'overview' && (
            <div className="space-y-6 text-slate-800">
              {/* Project Nature Label */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#3b82f6]" />
                  <span className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Project Classification:
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#0f172a] bg-white px-2.5 py-1 rounded border border-slate-300">
                    {details?.projectTypeBadge || 'Self-Directed Portfolio Design Concept (Non-Commercial)'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600">
                  <span className="font-bold">Software:</span>
                  <span>{project.software.join(' & ')}</span>
                </div>
              </div>

              {/* 1. Project Overview */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0f172a] border-b border-slate-200 pb-1.5">
                  <FileText className="w-4 h-4 text-[#3b82f6]" />
                  1. Project Overview
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-sans bg-slate-50/60 p-4 rounded-lg border border-slate-200/80">
                  {details?.projectOverview || project.description}
                </p>
              </div>

              {/* 2. Design Objectives */}
              {details?.designObjectives && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0f172a] border-b border-slate-200 pb-1.5">
                    <Target className="w-4 h-4 text-[#3b82f6]" />
                    2. Design Objectives
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {details.designObjectives.map((obj, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition"
                      >
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-slate-700 leading-normal">
                          {obj}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Main Components */}
              {details?.mainComponents && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0f172a] border-b border-slate-200 pb-1.5">
                    <Cpu className="w-4 h-4 text-[#3b82f6]" />
                    3. Main Components & Mechanical Architecture
                  </div>
                  <div className="space-y-2.5">
                    {details.mainComponents.map((comp, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="space-y-1 flex-1">
                          <div className="font-mono text-xs font-bold text-[#0f172a] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                            {comp.name}
                          </div>
                          <p className="text-xs text-slate-600 font-sans pl-4">
                            {comp.description}
                          </p>
                        </div>
                        {comp.materialOrSpec && (
                          <div className="sm:text-right pl-4 sm:pl-0 shrink-0">
                            <span className="text-[11px] font-mono text-slate-500 bg-white px-2.5 py-1 rounded border border-slate-200 inline-block font-semibold">
                              {comp.materialOrSpec}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Design Methodology */}
              {details?.designMethodology && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0f172a] border-b border-slate-200 pb-1.5">
                    <Workflow className="w-4 h-4 text-[#3b82f6]" />
                    4. Design Methodology & CAD Workflow
                  </div>
                  <div className="space-y-2">
                    {details.designMethodology.map((step, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg border border-slate-200 bg-white flex items-start gap-3"
                      >
                        <span className="font-mono text-xs font-bold text-[#3b82f6] bg-blue-50 px-2 py-0.5 rounded shrink-0">
                          Step 0{i + 1}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. DFM Considerations */}
              {details?.dfmConsiderations && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0f172a] border-b border-slate-200 pb-1.5">
                    <Wrench className="w-4 h-4 text-[#3b82f6]" />
                    5. Design for Manufacturing (DFM) Considerations
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {details.dfmConsiderations.map((dfm, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-lg border border-amber-200/80 bg-amber-50/40 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 leading-normal font-sans">
                          {dfm}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. Engineering Learning Outcomes */}
              {details?.engineeringOutcomes && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0f172a] border-b border-slate-200 pb-1.5">
                    <GraduationCap className="w-4 h-4 text-[#3b82f6]" />
                    6. Engineering Learning Outcomes
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {details.engineeringOutcomes.map((outcome, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-lg border border-emerald-200/80 bg-emerald-50/40 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 leading-normal font-sans">
                          {outcome}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: 3D CAD VIEWPORT */}
          {activeTab === '3d-cad' && (
            <div className="space-y-3">
              <div className="text-xs text-slate-500 font-mono flex items-center justify-between">
                <span>Interactive 3D Parametric CAD Viewport</span>
                <span className="text-[#3b82f6] font-bold">Rotate, Zoom, Explode, Wireframe Mode</span>
              </div>
              <Cad3DViewer initialModel={project.model3dType || 'bracket'} heightClass="h-[460px]" />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3.5 bg-slate-50">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Mechanical Design Engineering Portfolio</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono uppercase font-bold bg-[#0f172a] text-white hover:bg-[#1e293b] rounded transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
