import React, { useState } from 'react';
import { Layers, Wrench, FileText, Cpu, CheckCircle2, Star } from 'lucide-react';
import { SKILL_CATEGORIES, CORE_TECHNICAL_SKILLS } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  return (
    <section id="skills" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest font-mono block mb-1">
            03 // Technical Arsenal
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f172a] uppercase tracking-tight font-mono">
            Core Technical Skills
          </h2>
        </div>

        {/* 7 Core Requested Skills Primary Grid Showcase */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#3b82f6] fill-[#3b82f6]" />
              Core Competencies
            </h3>
            <span className="text-xs font-bold font-mono text-[#3b82f6] uppercase">
              ASME Y14.5 & ISO Standard
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {CORE_TECHNICAL_SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between hover:border-[#3b82f6] transition-all hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#3b82f6] bg-blue-50 px-2 py-0.5 rounded">
                      {skill.category}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      Core Skill
                    </span>
                  </div>

                  <h4 className="font-mono text-base font-bold text-[#0f172a]">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] font-mono text-slate-500 block">
                    {skill.fullName}
                  </span>

                  <p className="text-xs text-slate-600 font-sans mt-2 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono font-medium text-slate-700 bg-slate-50 px-2 py-0.5 rounded border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Categorized Skill Matrix */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-100 pb-5 mb-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
              Detailed Competency Matrix
            </h3>

            {/* Category Navigation Tabs */}
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.title}
                  onClick={() => setActiveCategory(idx)}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase font-bold rounded transition-all cursor-pointer ${
                    activeCategory === idx
                      ? 'bg-[#0f172a] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Category Skills List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SKILL_CATEGORIES[activeCategory].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 bg-slate-50 rounded-lg border border-slate-100 hover:border-slate-300 transition"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h4 className="font-mono text-sm font-bold text-[#0f172a] flex items-center gap-2">
                      {skill.name}
                      {skill.isHighlighted && (
                        <span className="text-[10px] font-mono bg-blue-50 text-[#3b82f6] font-bold px-1.5 py-0.5 rounded">
                          CORE
                        </span>
                      )}
                    </h4>
                    <span className="text-xs text-slate-500 font-mono">
                      Level: <strong className="text-[#3b82f6]">{skill.level}</strong>
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 font-sans leading-relaxed mb-3">
                  {skill.description}
                </p>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono font-medium text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Process Flow */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-3">
              Standard Mechanical Engineering CAD Pipeline:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center text-xs font-mono">
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <span className="text-[#0f172a] block font-bold">1. Concept</span>
                <span className="text-[10px] text-slate-500">Envelope & Motion</span>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <span className="text-[#0f172a] block font-bold">2. Skeleton Model</span>
                <span className="text-[10px] text-slate-500">Creo / SolidWorks</span>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <span className="text-[#0f172a] block font-bold">3. Sheet Metal</span>
                <span className="text-[10px] text-slate-500">K-Factor & Flat Blank</span>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <span className="text-[#0f172a] block font-bold">4. 3D Assembly</span>
                <span className="text-[10px] text-slate-500">Interference Checks</span>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <span className="text-[#0f172a] block font-bold">5. 2D Detailing</span>
                <span className="text-[10px] text-slate-500">AutoCAD & ASME Prints</span>
              </div>
              <div className="p-3 bg-blue-50 rounded border border-blue-100">
                <span className="text-[#3b82f6] block font-bold">6. Release</span>
                <span className="text-[10px] text-slate-500">GD&T & BOM Package</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
