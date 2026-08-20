import React, { useState } from 'react';
import { ZoomIn, Info, Eye, Layers, Compass, CheckCircle } from 'lucide-react';

export type DiagramType = 'ceiling-fan' | 'sheet-metal' | 'assembly' | 'drawing';

interface CadEngineeringDiagramProps {
  type: DiagramType;
  title?: string;
  variant?: 'card' | 'modal';
  interactive?: boolean;
}

export const CadEngineeringDiagram: React.FC<CadEngineeringDiagramProps> = ({
  type,
  title,
  variant = 'card',
  interactive = true,
}) => {
  const [activeView, setActiveView] = useState<'assembly' | 'section' | 'dimensions'>('assembly');
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  const isModal = variant === 'modal';

  return (
    <div
      className={`w-full bg-[#080d1a] relative overflow-hidden flex flex-col select-none border border-slate-700/60 rounded-lg shadow-inner ${
        isModal ? 'h-[440px] sm:h-[500px]' : 'h-64 sm:h-72'
      }`}
    >
      {/* Top Engineering Header & Status Bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#0e172e] border-b border-cyan-900/40 text-[10px] font-mono text-cyan-300/80 z-20">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-bold uppercase tracking-wider text-cyan-300">
            {type === 'ceiling-fan' && 'CAD SCHEMATIC: CEILING FAN MOTOR ASSEMBLY'}
            {type === 'sheet-metal' && 'CAD SCHEMATIC: SHEET METAL ELECTRICAL ENCLOSURE'}
            {type === 'assembly' && 'CAD SCHEMATIC: MECHANICAL BRACKET ASSEMBLY'}
            {type === 'drawing' && 'ASME Y14.5 / ISO 2D MANUFACTURING DRAWING'}
          </span>
        </div>

        {/* View Toggle Buttons for Modal or Card */}
        <div className="flex items-center gap-1">
          {isModal && (
            <div className="flex items-center bg-slate-900/80 rounded p-0.5 border border-cyan-500/20 mr-2">
              <button
                onClick={() => setActiveView('assembly')}
                className={`px-2 py-0.5 rounded text-[9px] transition cursor-pointer font-bold ${
                  activeView === 'assembly'
                    ? 'bg-cyan-500 text-[#080d1a]'
                    : 'text-slate-400 hover:text-cyan-300'
                }`}
              >
                Full Model
              </button>
              <button
                onClick={() => setActiveView('section')}
                className={`px-2 py-0.5 rounded text-[9px] transition cursor-pointer font-bold ${
                  activeView === 'section'
                    ? 'bg-cyan-500 text-[#080d1a]'
                    : 'text-slate-400 hover:text-cyan-300'
                }`}
              >
                Section / Exploded
              </button>
              <button
                onClick={() => setActiveView('dimensions')}
                className={`px-2 py-0.5 rounded text-[9px] transition cursor-pointer font-bold ${
                  activeView === 'dimensions'
                    ? 'bg-cyan-500 text-[#080d1a]'
                    : 'text-slate-400 hover:text-cyan-300'
                }`}
              >
                GD&T / DFM
              </button>
            </div>
          )}
          <span className="text-slate-500 hidden sm:inline">SCALE: 1:1</span>
          <span className="text-cyan-400 font-semibold px-1.5 py-0.2 bg-cyan-950/60 rounded border border-cyan-800/40">
            METRIC [MM]
          </span>
        </div>
      </div>

      {/* Main Diagram Area with Blueprint Grid */}
      <div className="relative flex-1 w-full h-full flex items-center justify-center p-2 sm:p-4 overflow-hidden bg-[#070c18]">
        {/* Engineering Isometric / Orthographic Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={`cad-grid-${type}-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#0284c7" strokeWidth="0.5" strokeDasharray="1,4" />
              <circle cx="0" cy="0" r="0.8" fill="#38bdf8" />
            </pattern>
            <pattern id="hatch-45" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.4" />
            </pattern>
            <pattern id="hatch-135" width="8" height="8" patternTransform="rotate(135 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#cad-grid-${type}-${variant})`} />
        </svg>

        {/* CAD Crosshairs Coordinate Indicator */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[9px] font-mono text-cyan-400/80 bg-slate-900/80 px-2 py-1 rounded border border-cyan-500/20 z-10">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>3RD ANGLE PROJECTION</span>
          <span className="text-slate-500">|</span>
          <span>ISO 128 / ASME Y14.5</span>
        </div>

        {/* Hovered Part Callout Tag */}
        {hoveredPart && (
          <div className="absolute top-3 left-3 bg-cyan-950/90 text-cyan-200 border border-cyan-400/50 px-2.5 py-1 rounded shadow-lg text-[10px] font-mono z-30 animate-in fade-in flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>{hoveredPart}</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 1. CEILING FAN MOTOR & ASSEMBLY CONCEPT DIAGRAM */}
        {/* ========================================================================= */}
        {type === 'ceiling-fan' && (
          <svg
            className="w-full h-full max-w-[620px] max-h-[380px] relative z-10 transition-all duration-300"
            viewBox="0 0 500 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Centerline Axis */}
            <line x1="250" y1="15" x2="250" y2="310" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="12,3,2,3" strokeOpacity="0.8" />
            <text x="254" y="25" fill="#38bdf8" fontSize="8" fontFamily="monospace">CL MOTOR AXIS</text>

            {/* Ceiling Shackle & Downrod Hook */}
            <g
              onMouseEnter={() => setHoveredPart('Ceiling Mounting Shackle & Safety Cotter Pin')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer group"
            >
              <rect x="238" y="25" width="24" height="22" rx="3" stroke="#38bdf8" strokeWidth="1.8" fill="#0369a1" fillOpacity="0.3" />
              <circle cx="250" cy="36" r="4" stroke="#67e8f9" strokeWidth="1.2" fill="#082f49" />
              <line x1="230" y1="36" x2="270" y2="36" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
            </g>

            {/* Upper Canopy (Cone) */}
            <g
              onMouseEnter={() => setHoveredPart('Upper Canopy: Wiring Concealment & Shackle Cover')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <path d="M 230 48 L 270 48 L 285 75 L 215 75 Z" stroke="#38bdf8" strokeWidth="1.6" fill="#0284c7" fillOpacity="0.25" />
              <line x1="215" y1="75" x2="285" y2="75" stroke="#38bdf8" strokeWidth="1.5" />
            </g>

            {/* Downrod Shaft with internal wiring conduit */}
            <g
              onMouseEnter={() => setHoveredPart('Downrod: Heavy-Gauge Steel Pipe (Ø19mm x 250mm)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="242" y="75" width="16" height="75" stroke="#38bdf8" strokeWidth="2" fill="#0369a1" fillOpacity="0.3" />
              <line x1="246" y1="75" x2="246" y2="150" stroke="#0ea5e9" strokeWidth="0.8" strokeDasharray="3,3" />
              <line x1="254" y1="75" x2="254" y2="150" stroke="#0ea5e9" strokeWidth="0.8" strokeDasharray="3,3" />
            </g>

            {/* Lower Canopy (Bell) */}
            <g
              onMouseEnter={() => setHoveredPart('Lower Canopy: Motor Top Flange Cover')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <path d="M 220 125 L 280 125 L 290 148 L 210 148 Z" stroke="#38bdf8" strokeWidth="1.6" fill="#0284c7" fillOpacity="0.25" />
            </g>

            {/* Upper Deep Groove Ball Bearing (6202ZZ) */}
            <g
              onMouseEnter={() => setHoveredPart('Upper Bearing: Deep Groove Ball Bearing (6202ZZ)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="232" y="152" width="36" height="12" stroke="#67e8f9" strokeWidth="1.5" fill="#0c4a6e" />
              <circle cx="238" cy="158" r="2.5" fill="#38bdf8" />
              <circle cx="262" cy="158" r="2.5" fill="#38bdf8" />
            </g>

            {/* Motor Housing & Stator / Rotor Assembly */}
            <g
              onMouseEnter={() => setHoveredPart('Motor Core: Stator Winding Lamination Stack & External Permanent Magnet Rotor')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Outer Motor Shell Housing */}
              <ellipse cx="250" cy="195" rx="85" ry="32" stroke="#38bdf8" strokeWidth="2.2" fill="#0284c7" fillOpacity="0.2" />
              <path d="M 165 195 L 165 220 C 165 240 335 240 335 220 L 335 195" stroke="#38bdf8" strokeWidth="2" fill="#0284c7" fillOpacity="0.25" />
              <ellipse cx="250" cy="220" rx="85" ry="32" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />

              {/* Stator Core Stacks (Cross-section view mode) */}
              {(activeView === 'section' || activeView === 'dimensions') && (
                <>
                  <rect x="195" y="175" width="40" height="38" stroke="#67e8f9" strokeWidth="1.4" fill="url(#hatch-45)" />
                  <rect x="265" y="175" width="40" height="38" stroke="#67e8f9" strokeWidth="1.4" fill="url(#hatch-135)" />
                  <text x="215" y="198" fill="#bae6fd" fontSize="7" fontFamily="monospace" textAnchor="middle">STATOR</text>
                  <text x="285" y="198" fill="#bae6fd" fontSize="7" fontFamily="monospace" textAnchor="middle">ROTOR</text>
                </>
              )}

              {/* Peripheral Ventilation & Heat Dissipation Slots */}
              <line x1="180" y1="205" x2="195" y2="218" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="195" y1="215" x2="210" y2="228" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="290" y1="228" x2="305" y2="215" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="305" y1="218" x2="320" y2="205" stroke="#38bdf8" strokeWidth="1.5" />
            </g>

            {/* Lower Bearing (6201ZZ) */}
            <g
              onMouseEnter={() => setHoveredPart('Lower Bearing: Deep Groove Ball Bearing (6201ZZ)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="236" y="228" width="28" height="10" stroke="#67e8f9" strokeWidth="1.5" fill="#0c4a6e" />
              <circle cx="242" cy="233" r="2" fill="#38bdf8" />
              <circle cx="258" cy="233" r="2" fill="#38bdf8" />
            </g>

            {/* Bottom Motor Cap */}
            <ellipse cx="250" cy="245" rx="42" ry="12" stroke="#38bdf8" strokeWidth="1.5" fill="#0369a1" fillOpacity="0.4" />

            {/* Blade Mounting Shanks & Aero Blades (Left & Right) */}
            <g
              onMouseEnter={() => setHoveredPart('Blade Mounting Shank Bracket (Pitch Angle: 12°)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Left Blade Shank & Aerofoil Profile */}
              <path d="M 168 205 L 125 195 L 35 180 C 25 188 30 202 50 205 L 125 215 L 168 215 Z" stroke="#38bdf8" strokeWidth="2" fill="#38bdf8" fillOpacity="0.18" />
              {/* Blade Fasteners (3x M5 Screws) */}
              <circle cx="130" cy="202" r="2.5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />
              <circle cx="145" cy="204" r="2.5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />
              <circle cx="160" cy="207" r="2.5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />

              {/* Right Blade Shank & Aerofoil Profile */}
              <path d="M 332 205 L 375 195 L 465 180 C 475 188 470 202 450 205 L 375 215 L 332 215 Z" stroke="#38bdf8" strokeWidth="2" fill="#38bdf8" fillOpacity="0.18" />
              <circle cx="370" cy="202" r="2.5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />
              <circle cx="355" cy="204" r="2.5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />
              <circle cx="340" cy="207" r="2.5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />
            </g>

            {/* Balloon Leader Callouts (Engineering Standard BOM numbers) */}
            <g className="font-mono text-[9px]">
              {/* 1: Shackle */}
              <line x1="230" y1="36" x2="160" y2="40" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="150" cy="40" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="150" y="43" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">1</text>

              {/* 2: Downrod */}
              <line x1="242" y1="100" x2="160" y2="100" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="150" cy="100" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="150" y="103" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">2</text>

              {/* 3: Motor Housing / Stator */}
              <line x1="335" y1="195" x2="395" y2="155" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="405" cy="150" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="405" y="153" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">3</text>

              {/* 4: Aerofoil Blade Shank */}
              <line x1="420" y1="205" x2="445" y2="255" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="450" cy="265" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="450" y="268" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">4</text>
            </g>

            {/* Dimensional Dimensions / Annotations */}
            <g className="font-mono text-[8px] text-slate-400">
              {/* Sweep Diameter Dimension */}
              <line x1="35" y1="300" x2="465" y2="300" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,2" />
              <line x1="35" y1="290" x2="35" y2="305" stroke="#94a3b8" strokeWidth="1" />
              <line x1="465" y1="290" x2="465" y2="305" stroke="#94a3b8" strokeWidth="1" />
              <text x="250" y="295" fill="#38bdf8" fontSize="8" fontWeight="bold" textAnchor="middle">Ø 1200 MM SWEEP DIAMETER [REF]</text>

              {/* Motor Diameter */}
              <line x1="165" y1="270" x2="335" y2="270" stroke="#64748b" strokeWidth="0.8" />
              <line x1="165" y1="265" x2="165" y2="275" stroke="#64748b" strokeWidth="0.8" />
              <line x1="335" y1="265" x2="335" y2="275" stroke="#64748b" strokeWidth="0.8" />
              <text x="250" y="266" fill="#94a3b8" fontSize="7" textAnchor="middle">Ø 210.0 ±0.2 MOTOR OD</text>
            </g>
          </svg>
        )}

        {/* ========================================================================= */}
        {/* 2. SHEET METAL ELECTRICAL ENCLOSURE CONCEPT DIAGRAM */}
        {/* ========================================================================= */}
        {type === 'sheet-metal' && (
          <svg
            className="w-full h-full max-w-[620px] max-h-[380px] relative z-10 transition-all duration-300"
            viewBox="0 0 500 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* 3D Isometric Formed Enclosure Box */}
            <g
              onMouseEnter={() => setHoveredPart('Formed Sheet Metal Enclosure Body (1.5mm CRCA Steel)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Back Plate Base Wall */}
              <polygon points="120,60 360,60 410,120 170,120" stroke="#0284c7" strokeWidth="1.2" fill="#0369a1" fillOpacity="0.15" />

              {/* Bottom Base Floor */}
              <polygon points="70,180 310,180 410,120 170,120" stroke="#38bdf8" strokeWidth="1.8" fill="#0284c7" fillOpacity="0.25" />

              {/* Left Side Formed Flange Wall */}
              <polygon points="70,180 70,240 170,180 170,120" stroke="#38bdf8" strokeWidth="2" fill="#38bdf8" fillOpacity="0.2" />

              {/* Front Lower Return Flange */}
              <polygon points="70,240 310,240 410,180 170,180" stroke="#38bdf8" strokeWidth="2" fill="#0369a1" fillOpacity="0.3" />

              {/* Right Side Formed Wall */}
              <polygon points="310,240 310,180 410,120 410,180" stroke="#38bdf8" strokeWidth="2" fill="#38bdf8" fillOpacity="0.18" />

              {/* Top Formed Flange with 90° Air Bend */}
              <polygon points="120,60 120,110 360,110 360,60" stroke="#38bdf8" strokeWidth="1.8" fill="#0284c7" fillOpacity="0.2" />
            </g>

            {/* Corner Bend Reliefs & Notches */}
            <g
              onMouseEnter={() => setHoveredPart('Corner Bend Reliefs: R1.5 Rectangular / Tear Reliefs (No Tearing)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="68" y="177" width="5" height="5" stroke="#fb7185" strokeWidth="1.5" fill="#f43f5e" />
              <rect x="307" y="177" width="5" height="5" stroke="#fb7185" strokeWidth="1.5" fill="#f43f5e" />
              <rect x="168" y="117" width="5" height="5" stroke="#fb7185" strokeWidth="1.5" fill="#f43f5e" />
            </g>

            {/* DIN Rail Mounting Slots & PEM Fastener Studs */}
            <g
              onMouseEnter={() => setHoveredPart('PEM Self-Clinching Studs (M4 Thread) & DIN-Rail Mounting Slots')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* DIN Rail Horizontal Channel in Enclosure Base */}
              <polygon points="150,155 350,155 370,140 170,140" stroke="#67e8f9" strokeWidth="1.4" fill="#0c4a6e" fillOpacity="0.5" />
              <circle cx="210" cy="148" r="3" stroke="#67e8f9" strokeWidth="1.2" fill="#38bdf8" />
              <circle cx="260" cy="148" r="3" stroke="#67e8f9" strokeWidth="1.2" fill="#38bdf8" />
              <circle cx="310" cy="148" r="3" stroke="#67e8f9" strokeWidth="1.2" fill="#38bdf8" />

              {/* PEM Clinch Studs on Baseplate */}
              <circle cx="110" cy="205" r="4" stroke="#67e8f9" strokeWidth="1.5" fill="#082f49" />
              <circle cx="110" cy="205" r="1.5" fill="#67e8f9" />
              <circle cx="270" cy="205" r="4" stroke="#67e8f9" strokeWidth="1.5" fill="#082f49" />
              <circle cx="270" cy="205" r="1.5" fill="#67e8f9" />
            </g>

            {/* Louver Airflow Ventilation Grille */}
            <g
              onMouseEnter={() => setHoveredPart('Formed Louver Slots for Ingress Protection (IP54 Passive Ventilation)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <line x1="330" y1="210" x2="380" y2="175" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="330" y1="220" x2="380" y2="185" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="330" y1="230" x2="380" y2="195" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Cable Gland Knockouts (Conduit PG/M20) */}
            <g
              onMouseEnter={() => setHoveredPart('Conduit Knockouts: Ø20.5mm / Ø25.5mm Cable Gland Entries')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <ellipse cx="110" cy="155" rx="7" ry="4" stroke="#38bdf8" strokeWidth="1.5" fill="#082f49" />
              <ellipse cx="130" cy="142" rx="7" ry="4" stroke="#38bdf8" strokeWidth="1.5" fill="#082f49" />
            </g>

            {/* Unfolded Flat Pattern Inset (Bottom Left / Overlay) */}
            <g
              onMouseEnter={() => setHoveredPart('Unfolded Flat Pattern: K-Factor=0.42, Bend Allowance & Flat DXF Blank')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="25" y="25" width="80" height="60" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3,2" fill="#0f172a" fillOpacity="0.8" />
              <rect x="40" y="37" width="50" height="36" stroke="#38bdf8" strokeWidth="1.2" fill="#0284c7" fillOpacity="0.3" />
              <line x1="40" y1="37" x2="25" y2="37" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="2,2" />
              <line x1="90" y1="37" x2="105" y2="37" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="2,2" />
              <text x="65" y="58" fill="#bae6fd" fontSize="6" fontFamily="monospace" textAnchor="middle">FLAT BLANK</text>
              <text x="65" y="77" fill="#38bdf8" fontSize="6" fontFamily="monospace" textAnchor="middle">K=0.42 BEND DED.</text>
            </g>

            {/* Leader Annotations & Callouts */}
            <g className="font-mono text-[9px]">
              {/* Callout 1: Relief Notch */}
              <line x1="70" y1="180" x2="35" y2="140" stroke="#f43f5e" strokeWidth="1" />
              <text x="35" y="132" fill="#fb7185" fontSize="8" fontWeight="bold">BEND RELIEF R1.5</text>

              {/* Callout 2: 90 deg bend */}
              <line x1="310" y1="240" x2="380" y2="280" stroke="#67e8f9" strokeWidth="1" />
              <text x="385" y="283" fill="#67e8f9" fontSize="8" fontWeight="bold">90° AIR BEND (R1.5)</text>

              {/* Callout 3: PEM Fastener */}
              <line x1="270" y1="205" x2="295" y2="295" stroke="#67e8f9" strokeWidth="1" />
              <text x="300" y="302" fill="#67e8f9" fontSize="8" fontWeight="bold">PEM M4 CLINCH STUDS</text>

              {/* Callout 4: Louver Vent */}
              <line x1="360" y1="190" x2="425" y2="150" stroke="#38bdf8" strokeWidth="1" />
              <text x="430" y="152" fill="#38bdf8" fontSize="8" fontWeight="bold">IP54 LOUVER VENT</text>
            </g>

            {/* DFM Specifications Box */}
            <g className="font-mono text-[8px] text-slate-400">
              <rect x="25" y="280" width="220" height="35" stroke="#334155" strokeWidth="1" fill="#0f172a" fillOpacity="0.9" />
              <text x="32" y="293" fill="#38bdf8" fontWeight="bold">SHEET THICKNESS: 1.5mm CRCA</text>
              <text x="32" y="306" fill="#94a3b8">MIN FLANGE: 12.0mm | LASER CUT & BRAKE FORM</text>
            </g>
          </svg>
        )}

        {/* ========================================================================= */}
        {/* 3. MECHANICAL BRACKET ASSEMBLY CONCEPT DIAGRAM */}
        {/* ========================================================================= */}
        {type === 'assembly' && (
          <svg
            className="w-full h-full max-w-[620px] max-h-[380px] relative z-10 transition-all duration-300"
            viewBox="0 0 500 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Exploded Alignment Axis (Centerline) */}
            <line x1="40" y1="170" x2="460" y2="170" stroke="#0ea5e9" strokeWidth="1.2" strokeDasharray="14,3,3,3" strokeOpacity="0.8" />
            <text x="465" y="173" fill="#38bdf8" fontSize="8" fontFamily="monospace">EXPLODE AXIS</text>

            {/* 1. Base Mounting Bracket Chassis with Gusset */}
            <g
              onMouseEnter={() => setHoveredPart('Item 1: Heavy-Duty Structural Mounting Bracket with Reinforcing Gusset')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Back Base Flange */}
              <path d="M 120 70 L 160 70 L 160 270 L 120 270 Z" stroke="#38bdf8" strokeWidth="2" fill="#0284c7" fillOpacity="0.25" />
              {/* Base Mount Holes */}
              <circle cx="140" cy="95" r="6" stroke="#67e8f9" strokeWidth="1.5" fill="#082f49" />
              <circle cx="140" cy="245" r="6" stroke="#67e8f9" strokeWidth="1.5" fill="#082f49" />

              {/* Horizontal Clevis Arm Projection */}
              <path d="M 160 135 L 240 135 L 265 170 L 240 205 L 160 205 Z" stroke="#38bdf8" strokeWidth="2.2" fill="#0369a1" fillOpacity="0.3" />
              {/* Pivot Bore (Center Hole) */}
              <circle cx="230" cy="170" r="16" stroke="#67e8f9" strokeWidth="2" fill="#082f49" />
              {/* Stiffener Triangular Gusset */}
              <polygon points="160,110 200,135 160,135" stroke="#38bdf8" strokeWidth="1.6" fill="#38bdf8" fillOpacity="0.2" />
              <polygon points="160,230 200,205 160,205" stroke="#38bdf8" strokeWidth="1.6" fill="#38bdf8" fillOpacity="0.2" />
            </g>

            {/* 2. Oilite Bronze Bushing Sleeve */}
            <g
              onMouseEnter={() => setHoveredPart('Item 2: Oil-Impregnated Sintered Bronze Flanged Bushing (Interference H7/p6 Fit)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="275" y="152" width="22" height="36" rx="2" stroke="#fbbf24" strokeWidth="1.8" fill="#d97706" fillOpacity="0.3" />
              <rect x="270" y="146" width="6" height="48" rx="1" stroke="#fbbf24" strokeWidth="1.5" fill="#d97706" fillOpacity="0.4" />
              <circle cx="286" cy="170" r="8" stroke="#fef08a" strokeWidth="1.2" fill="#082f49" />
            </g>

            {/* 3. High-Tensile Pivot Shoulder Pin / Hex Bolt */}
            <g
              onMouseEnter={() => setHoveredPart('Item 3: Grade 8.8 M10 Precision Shoulder Pivot Bolt')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Hex Head */}
              <polygon points="60,150 78,140 78,200 60,190" stroke="#38bdf8" strokeWidth="2" fill="#0369a1" fillOpacity="0.4" />
              {/* Shoulder Shank */}
              <rect x="78" y="158" width="35" height="24" stroke="#38bdf8" strokeWidth="2" fill="#0284c7" fillOpacity="0.3" />
              {/* Threaded Tip */}
              <rect x="113" y="162" width="15" height="16" stroke="#94a3b8" strokeWidth="1.5" fill="#334155" />
              {/* Thread lines */}
              <line x1="117" y1="162" x2="117" y2="178" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="121" y1="162" x2="121" y2="178" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="125" y1="162" x2="125" y2="178" stroke="#cbd5e1" strokeWidth="1" />
            </g>

            {/* 4. Hardened Flat Washer & Spring Washer */}
            <g
              onMouseEnter={() => setHoveredPart('Item 4: Hardened Steel Flat Washer (ISO 7089) & Spring Lock Washer')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Flat Washer */}
              <rect x="325" y="148" width="6" height="44" rx="1" stroke="#67e8f9" strokeWidth="1.5" fill="#0e7490" />
              {/* Split Spring Washer */}
              <rect x="335" y="150" width="6" height="40" rx="1" stroke="#67e8f9" strokeWidth="1.5" fill="#0891b2" />
            </g>

            {/* 5. Nyloc Locking Nut */}
            <g
              onMouseEnter={() => setHoveredPart('Item 5: Nylon Insert Self-Locking Hex Nut (ISO 7040 M10)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <polygon points="350,146 370,140 370,200 350,194" stroke="#38bdf8" strokeWidth="2" fill="#0369a1" fillOpacity="0.4" />
              <rect x="370" y="148" width="6" height="44" rx="2" stroke="#38bdf8" strokeWidth="1.5" fill="#0284c7" />
              <circle cx="360" cy="170" r="5" stroke="#67e8f9" strokeWidth="1" fill="#082f49" />
            </g>

            {/* Balloon Leader Numbers */}
            <g className="font-mono text-[9px]">
              {/* 1: Bolt */}
              <line x1="68" y1="140" x2="68" y2="85" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="68" cy="75" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="68" y="78" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">1</text>

              {/* 2: Bracket */}
              <line x1="200" y1="135" x2="200" y2="55" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="200" cy="45" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="200" y="48" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">2</text>

              {/* 3: Bushing */}
              <line x1="285" y1="146" x2="285" y2="75" stroke="#fbbf24" strokeWidth="1" />
              <circle cx="285" cy="65" r="10" stroke="#fbbf24" strokeWidth="1.2" fill="#0f172a" />
              <text x="285" y="68" fill="#fef08a" fontSize="9" fontWeight="bold" textAnchor="middle">3</text>

              {/* 4: Washers */}
              <line x1="330" y1="148" x2="345" y2="95" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="350" cy="85" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="350" y="88" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">4</text>

              {/* 5: Nyloc Nut */}
              <line x1="365" y1="140" x2="405" y2="95" stroke="#67e8f9" strokeWidth="1" />
              <circle cx="415" cy="85" r="10" stroke="#38bdf8" strokeWidth="1.2" fill="#0f172a" />
              <text x="415" y="88" fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle">5</text>
            </g>

            {/* GD&T Feature Control Frame Block */}
            <g className="font-mono text-[8px] text-slate-300">
              <rect x="25" y="280" width="240" height="35" stroke="#38bdf8" strokeWidth="1" fill="#0f172a" fillOpacity="0.9" />
              {/* Feature Control Frame: Positional Tolerance */}
              <rect x="32" y="288" width="18" height="18" stroke="#67e8f9" strokeWidth="1" />
              <text x="41" y="300" fill="#67e8f9" textAnchor="middle" fontSize="10">⌖</text>
              <rect x="50" y="288" width="55" height="18" stroke="#67e8f9" strokeWidth="1" />
              <text x="77" y="300" fill="#67e8f9" textAnchor="middle">Ø 0.05 Ⓜ</text>
              <rect x="105" y="288" width="20" height="18" stroke="#67e8f9" strokeWidth="1" />
              <text x="115" y="300" fill="#67e8f9" textAnchor="middle">A</text>
              <rect x="125" y="288" width="20" height="18" stroke="#67e8f9" strokeWidth="1" />
              <text x="135" y="300" fill="#67e8f9" textAnchor="middle">B</text>
              <rect x="145" y="288" width="20" height="18" stroke="#67e8f9" strokeWidth="1" />
              <text x="155" y="300" fill="#67e8f9" textAnchor="middle">C</text>
              <text x="175" y="300" fill="#94a3b8" fontSize="7">PIVOT HOLE FIT: H7</text>
            </g>
          </svg>
        )}

        {/* ========================================================================= */}
        {/* 4. MANUFACTURING DRAWING / DFM PROJECT CONCEPT DIAGRAM */}
        {/* ========================================================================= */}
        {type === 'drawing' && (
          <svg
            className="w-full h-full max-w-[620px] max-h-[380px] relative z-10 transition-all duration-300"
            viewBox="0 0 500 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Standard Drafting Sheet Border & Zone Grid Lines */}
            <rect x="15" y="15" width="470" height="310" stroke="#38bdf8" strokeWidth="1.8" fill="#070c18" />
            <rect x="19" y="19" width="462" height="302" stroke="#0ea5e9" strokeWidth="0.8" />

            {/* ASME Title Block (Bottom Right) */}
            <g className="font-mono text-[7px] text-slate-300">
              <rect x="290" y="240" width="191" height="81" stroke="#38bdf8" strokeWidth="1.5" fill="#0f172a" />
              <line x1="290" y1="260" x2="481" y2="260" stroke="#38bdf8" strokeWidth="0.8" />
              <line x1="290" y1="285" x2="481" y2="285" stroke="#38bdf8" strokeWidth="0.8" />
              <line x1="390" y1="240" x2="390" y2="285" stroke="#38bdf8" strokeWidth="0.8" />

              <text x="295" y="252" fill="#94a3b8">DWG NO: ME-DFM-2024-01</text>
              <text x="395" y="252" fill="#67e8f9" fontWeight="bold">REV: B</text>
              <text x="295" y="275" fill="#ffffff" fontWeight="bold" fontSize="8">PRECISION MANIFOLD / DFM</text>
              <text x="395" y="275" fill="#94a3b8">SCALE: 1:1</text>
              <text x="295" y="300" fill="#94a3b8">UNITS: MM | ASME Y14.5-2018</text>
              <text x="295" y="312" fill="#38bdf8" fontWeight="bold">DESIGN FOR MANUFACTURING</text>
            </g>

            {/* 3rd Angle Projection Symbol in Title Block */}
            <g transform="translate(440, 290)">
              <circle cx="10" cy="10" r="7" stroke="#38bdf8" strokeWidth="0.8" />
              <circle cx="10" cy="10" r="3" stroke="#38bdf8" strokeWidth="0.8" />
              <polygon points="20,4 30,7 30,13 20,16" stroke="#38bdf8" strokeWidth="0.8" />
            </g>

            {/* VIEW 1: FRONT ELEVATION VIEW WITH DIMENSIONS */}
            <g
              onMouseEnter={() => setHoveredPart('View 1: Front Elevation with Linear Tolerances & Datum [A]')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="45" y="60" width="95" height="110" stroke="#38bdf8" strokeWidth="1.8" fill="#0284c7" fillOpacity="0.15" />
              {/* Internal Machined Cavities & Bore Lines (Dashed Hidden Lines) */}
              <rect x="65" y="80" width="55" height="40" stroke="#67e8f9" strokeWidth="1" strokeDasharray="3,2" />
              <circle cx="92.5" cy="100" r="12" stroke="#67e8f9" strokeWidth="1" strokeDasharray="3,2" />

              {/* Centerlines */}
              <line x1="35" y1="115" x2="150" y2="115" stroke="#0ea5e9" strokeWidth="0.8" strokeDasharray="6,2,1,2" />
              <line x1="92.5" y1="50" x2="92.5" y2="180" stroke="#0ea5e9" strokeWidth="0.8" strokeDasharray="6,2,1,2" />

              {/* Linear Dimensions */}
              <line x1="30" y1="60" x2="30" y2="170" stroke="#67e8f9" strokeWidth="0.8" />
              <line x1="26" y1="60" x2="34" y2="60" stroke="#67e8f9" strokeWidth="0.8" />
              <line x1="26" y1="170" x2="34" y2="170" stroke="#67e8f9" strokeWidth="0.8" />
              <text x="24" y="118" fill="#67e8f9" fontSize="7" fontFamily="monospace" textAnchor="end">110.00 ±0.05</text>

              {/* Datum Feature Symbol [A] */}
              <rect x="80" y="170" width="25" height="12" stroke="#38bdf8" strokeWidth="1" fill="#0f172a" />
              <text x="92.5" y="179" fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">- A -</text>
              <line x1="92.5" y1="170" x2="92.5" y2="160" stroke="#38bdf8" strokeWidth="1" />
            </g>

            {/* VIEW 2: RIGHT SECTION VIEW A-A (CROSS-SECTION WITH 45° HATCHING) */}
            <g
              onMouseEnter={() => setHoveredPart('View 2: Section A-A with 45° Cross-Hatch & CNC Internal Fillet Radii R3.0')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              {/* Outer Hatched Section Body */}
              <polygon points="175,60 255,60 255,170 175,170" stroke="#38bdf8" strokeWidth="1.8" fill="url(#hatch-45)" />

              {/* Through-Bore and Counterbore Channel */}
              <rect x="195" y="60" width="40" height="25" stroke="#38bdf8" strokeWidth="1.5" fill="#070c18" />
              <rect x="205" y="85" width="20" height="85" stroke="#38bdf8" strokeWidth="1.5" fill="#070c18" />

              {/* Internal Radius Callout for CNC End-Mill Tooling */}
              <path d="M 195 85 Q 200 85 205 85" stroke="#fbbf24" strokeWidth="1.5" />
              <line x1="205" y1="85" x2="235" y2="40" stroke="#fbbf24" strokeWidth="1" />
              <text x="238" y="38" fill="#fef08a" fontSize="7" fontFamily="monospace">R3.0 CNC CORNER (DFM)</text>

              <text x="215" y="195" fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">SECTION A-A</text>
            </g>

            {/* VIEW 3: TOP PLAN VIEW (BOLT CIRCLE DIAMETER PCD) */}
            <g
              onMouseEnter={() => setHoveredPart('View 3: Top Plan View showing 6x M6 Bolt Circle (Ø80 PCD ±0.1)')}
              onMouseLeave={() => setHoveredPart(null)}
              className="cursor-pointer"
            >
              <rect x="45" y="210" width="95" height="95" stroke="#38bdf8" strokeWidth="1.8" fill="#0284c7" fillOpacity="0.15" />
              <circle cx="92.5" cy="257.5" r="30" stroke="#67e8f9" strokeWidth="0.8" strokeDasharray="3,3" />

              {/* 6-Hole Bolt Pattern on PCD */}
              <circle cx="122.5" cy="257.5" r="3" stroke="#38bdf8" strokeWidth="1.2" fill="#082f49" />
              <circle cx="62.5" cy="257.5" r="3" stroke="#38bdf8" strokeWidth="1.2" fill="#082f49" />
              <circle cx="107.5" cy="231.5" r="3" stroke="#38bdf8" strokeWidth="1.2" fill="#082f49" />
              <circle cx="77.5" cy="231.5" r="3" stroke="#38bdf8" strokeWidth="1.2" fill="#082f49" />
              <circle cx="107.5" cy="283.5" r="3" stroke="#38bdf8" strokeWidth="1.2" fill="#082f49" />
              <circle cx="77.5" cy="283.5" r="3" stroke="#38bdf8" strokeWidth="1.2" fill="#082f49" />

              <text x="92.5" y="315" fill="#67e8f9" fontSize="7" fontFamily="monospace" textAnchor="middle">6x M6 TAP ON Ø80 PCD</text>
            </g>

            {/* GD&T Feature Control Frame (Flatness & Perpendicularity) */}
            <g className="font-mono text-[8px] text-slate-300">
              <rect x="175" y="210" width="105" height="40" stroke="#38bdf8" strokeWidth="1" fill="#0f172a" />
              {/* Flatness */}
              <rect x="180" y="215" width="16" height="15" stroke="#67e8f9" strokeWidth="0.8" />
              <text x="188" y="226" fill="#67e8f9" textAnchor="middle" fontSize="9">⏥</text>
              <rect x="196" y="215" width="45" height="15" stroke="#67e8f9" strokeWidth="0.8" />
              <text x="218" y="226" fill="#67e8f9" textAnchor="middle">0.02</text>

              {/* Perpendicularity */}
              <rect x="180" y="230" width="16" height="15" stroke="#67e8f9" strokeWidth="0.8" />
              <text x="188" y="241" fill="#67e8f9" textAnchor="middle" fontSize="9">⟂</text>
              <rect x="196" y="230" width="45" height="15" stroke="#67e8f9" strokeWidth="0.8" />
              <text x="218" y="241" fill="#67e8f9" textAnchor="middle">0.03 | A</text>

              {/* Surface Finish Callout */}
              <text x="245" y="226" fill="#38bdf8" fontSize="9">▽ Ra 1.6</text>
            </g>

            {/* DFM Drawing Notes Block */}
            <g className="font-mono text-[7px] text-slate-400">
              <text x="175" y="265" fill="#38bdf8" fontWeight="bold">DFM NOTES:</text>
              <text x="175" y="275">1. UNTOLERANCED DIMS: ISO 2768-mK</text>
              <text x="175" y="285">2. BREAK ALL SHARP EDGES 0.2 - 0.4 MM</text>
            </g>
          </svg>
        )}
      </div>

      {/* Interactive Bottom Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#0c1426] border-t border-cyan-900/40 text-[10px] font-mono text-slate-400 z-20">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-bold uppercase">{title || 'CAD Illustration'}</span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-slate-400 hidden sm:inline">Creo / AutoCAD / SolidWorks Engineering Schematics</span>
        </div>

        <div className="flex items-center gap-1.5 text-cyan-300">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[9px] text-emerald-300 font-semibold uppercase">DFM Validated</span>
        </div>
      </div>
    </div>
  );
};
