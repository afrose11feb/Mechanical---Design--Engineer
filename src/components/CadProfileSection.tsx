import React, { useState } from 'react';
import { Box, FileText, Wrench, CheckCircle2, Award, Compass, Layers } from 'lucide-react';
import { CAD_PROFILE_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { Cad3DViewer } from './Cad3DViewer';
import { CadBlueprintViewer } from './CadBlueprintViewer';
import { SheetMetalCalculator } from './SheetMetalCalculator';

export const CadProfileSection: React.FC = () => {
  const [activeCadTab, setActiveCadTab] = useState<'3d-viewer' | '2d-blueprint' | 'sheet-metal-calc'>('3d-viewer');

  return (
    <section id="cad-profile" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest font-mono block mb-1">
              06 // Precision Engineering Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0f172a] uppercase tracking-tight font-mono">
              CAD Profile & Technical Standards
            </h2>
          </div>

          {/* Interactive Profile View Switcher */}
          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveCadTab('3d-viewer')}
              className={`px-3 py-1.5 text-xs font-mono uppercase font-bold rounded transition-all flex items-center gap-1.5 cursor-pointer ${
                activeCadTab === '3d-viewer'
                  ? 'bg-[#0f172a] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-50'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Viewport</span>
            </button>

            <button
              onClick={() => setActiveCadTab('2d-blueprint')}
              className={`px-3 py-1.5 text-xs font-mono uppercase font-bold rounded transition-all flex items-center gap-1.5 cursor-pointer ${
                activeCadTab === '2d-blueprint'
                  ? 'bg-[#0f172a] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-50'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>2D Blueprint</span>
            </button>

            <button
              onClick={() => setActiveCadTab('sheet-metal-calc')}
              className={`px-3 py-1.5 text-xs font-mono uppercase font-bold rounded transition-all flex items-center gap-1.5 cursor-pointer ${
                activeCadTab === 'sheet-metal-calc'
                  ? 'bg-[#0f172a] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0f172a] hover:bg-slate-50'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>K-Factor Engine</span>
            </button>
          </div>
        </div>

        {/* Highlight Banner / CAD Technical Standards Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
          <div className="md:col-span-5 bg-[#0f172a] p-6 rounded-xl shadow-sm text-white flex flex-col justify-between border-l-4 border-[#3b82f6]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#3b82f6] block mb-2 font-mono">
                CAD Software Specialization
              </span>
              <div className="text-xl font-bold font-mono mb-2">
                Creo • AutoCAD • SolidWorks
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Specialized in parametric 3D CAD modelling, top-down assembly skeleton architecture, sheet metal flat pattern generation, and ASME Y14.5 2D manufacturing prints.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-1.5 mt-4 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>3D Parametric CAD:</span>
                <span className="text-[#3b82f6] font-bold">Creo & SolidWorks</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>2D Production Drafting:</span>
                <span className="text-[#3b82f6] font-bold">AutoCAD</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono block mb-2">
                Design for Manufacturing & Quality Standards
              </span>
              <h3 className="text-lg font-bold text-[#0f172a] font-mono mb-2">
                ASME Y14.5 & ISO 1101 Production Standards
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mb-4">
                Parts and assemblies are modelled with awareness of CNC machine toolpaths, sheet metal bend allowance formulas, punch clearances, and inspection datum reference frames (A|B|C).
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-xs font-mono">
              <div className="p-2.5 bg-slate-50 rounded border border-slate-100 text-center">
                <span className="font-bold text-[#0f172a] block">ISO 2768-mK</span>
                <span className="text-[10px] text-slate-500">General Tol</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-100 text-center">
                <span className="font-bold text-[#0f172a] block">ASME Y14.5</span>
                <span className="text-[10px] text-slate-500">GD&T Standards</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-100 text-center">
                <span className="font-bold text-[#0f172a] block">AWS D1.1</span>
                <span className="text-[10px] text-slate-500">Weld Symbols</span>
              </div>
              <div className="p-2.5 bg-blue-50 rounded border border-blue-100 text-center">
                <span className="font-bold text-[#3b82f6] block">DFM / DFA</span>
                <span className="text-[10px] text-slate-500">Manufacturing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interactive Stage */}
        <div className="mb-10">
          {activeCadTab === '3d-viewer' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <Cad3DViewer heightClass="h-[500px]" />
              <div className="text-center font-mono text-xs text-slate-500">
                Interactive Three.js Viewport • Click and drag to orbit • Scroll to zoom • Toggle Solid, Wireframe & Exploded View.
              </div>
            </div>
          )}

          {activeCadTab === '2d-blueprint' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <CadBlueprintViewer />
            </div>
          )}

          {activeCadTab === 'sheet-metal-calc' && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <SheetMetalCalculator />
            </div>
          )}
        </div>

        {/* CAD Software Breakdown Cards (Creo, AutoCAD, SolidWorks) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {CAD_PROFILE_DATA.primarySoftware.map((software) => (
            <div
              key={software.name}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:border-[#3b82f6] transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-[#3b82f6] font-bold bg-blue-50 px-2 py-0.5 rounded">
                    {software.name}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">
                    Core Software
                  </span>
                </div>

                <h3 className="font-mono text-base font-bold text-[#0f172a] mb-2">
                  {software.name === 'Creo' ? 'PTC Creo Parametric' : software.name === 'AutoCAD' ? 'Autodesk AutoCAD' : 'Dassault SolidWorks'}
                </h3>

                {/* Specialties list */}
                <div className="space-y-1.5 mb-4">
                  {software.specialties.map((spec) => (
                    <div key={spec} className="text-xs text-slate-600 font-sans flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialization tags */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1">
                {software.certifications.map((c) => (
                  <span key={c} className="text-[10px] font-mono text-slate-700 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Drafting Standards & Sheet Metal Rules Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 6 Cols: Drafting Standards */}
          <div className="lg:col-span-6 bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
            <h3 className="font-mono text-sm font-bold text-[#0f172a] uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#3b82f6]" />
              Applied Drafting & Tolerancing Standards
            </h3>
            <div className="space-y-3">
              {CAD_PROFILE_DATA.draftingStandards.map((std) => (
                <div key={std.standard} className="p-3.5 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#0f172a] mb-1">
                    <span>{std.standard}</span>
                    <span className="text-[10px] text-slate-500 font-normal">{std.organization}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    {std.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 6 Cols: Sheet Metal Design Rules */}
          <div className="lg:col-span-6 bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
            <h3 className="font-mono text-sm font-bold text-[#0f172a] uppercase tracking-wider flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#3b82f6]" />
              Sheet Metal Design & Press Brake Guidelines
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CAD_PROFILE_DATA.sheetMetalExpertise.map((rule) => (
                <div key={rule.title} className="p-3.5 bg-slate-50 rounded-lg border border-slate-100 flex flex-col justify-between">
                  <div>
                    <h4 className="font-mono text-xs font-bold text-[#0f172a] mb-1.5">
                      {rule.title}
                    </h4>
                    <p className="text-xs text-slate-600 font-sans leading-relaxed">
                      {rule.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
