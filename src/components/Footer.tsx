import React from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-10 pb-6 relative text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Monogram */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#3b82f6] text-white flex items-center justify-center font-bold text-xs font-mono rounded">
                CAD
              </div>
              <div>
                <span className="font-mono text-base font-bold text-[#0f172a] tracking-tight block">
                  Mechanical Design Engineer
                </span>
                <span className="text-xs font-mono text-[#3b82f6] font-semibold uppercase flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-sans max-w-sm leading-relaxed">
              Specialized in Creo, AutoCAD, SolidWorks, 3D CAD Modelling, Sheet Metal Design, and ASME Y14.5 Manufacturing Drawings.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 font-mono text-xs">
            <h4 className="text-[#0f172a] font-bold uppercase tracking-wider text-[11px] mb-2">
              Portfolio Navigation
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-slate-600">
              <a href="#home" className="hover:text-[#3b82f6] transition">01. Home</a>
              <a href="#about" className="hover:text-[#3b82f6] transition">02. About Me</a>
              <a href="#skills" className="hover:text-[#3b82f6] transition">03. Skills</a>
              <a href="#experience" className="hover:text-[#3b82f6] transition">04. Experience</a>
              <a href="#projects" className="hover:text-[#3b82f6] transition">05. Projects</a>
              <a href="#cad-profile" className="hover:text-[#3b82f6] transition">06. CAD Profile</a>
              <a href="#contact" className="hover:text-[#3b82f6] transition">07. Contact</a>
            </div>
          </div>

          {/* Technical Standards Info */}
          <div className="space-y-2 font-mono text-xs">
            <h4 className="text-[#0f172a] font-bold uppercase tracking-wider text-[11px] mb-2">
              Core Technical Standards
            </h4>
            <div className="space-y-1 text-slate-500 text-[11px]">
              <div>• ASME Y14.5 (GD&T Standards)</div>
              <div>• ISO 1101 & ISO 2768-mK</div>
              <div>• AWS D1.1 Welding Symbols</div>
              <div>• Parametric 3D CAD Modeling</div>
              <div>• Sheet Metal K-Factor Calibration</div>
            </div>
          </div>
        </div>

        {/* ASME Drawing Title Block Style Ribbon */}
        <div className="border border-slate-200 bg-slate-50 rounded-lg p-3 text-xs font-mono text-slate-600 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase">STATUS</span>
            <span className="text-emerald-700 font-bold">RELEASED</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase">DISCIPLINE</span>
            <span className="text-[#0f172a] font-bold">MECHANICAL DESIGN</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase">PROJECTION</span>
            <span className="text-[#3b82f6] font-bold">3RD ANGLE (ISO)</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase">UNITS</span>
            <span className="text-slate-800 font-bold">MM (METRIC)</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase">LOCATION</span>
            <span className="text-[#0f172a] font-bold">HYDERABAD, INDIA</span>
          </div>
          <div className="flex items-center justify-end">
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded bg-white hover:bg-[#0f172a] hover:text-white text-slate-700 border border-slate-200 transition flex items-center gap-1 text-[11px] font-bold cursor-pointer"
              title="Return to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest pt-3 border-t border-slate-100">
          <span>Mechanical Design Engineer • Hyderabad, Telangana, India</span>
          <span>ASME Y14.5 & ISO Standard Compliance</span>
        </div>
      </div>
    </footer>
  );
};
