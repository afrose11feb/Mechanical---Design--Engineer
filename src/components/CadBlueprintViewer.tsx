import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Crosshair, Info } from 'lucide-react';

interface GDTHoverItem {
  code: string;
  name: string;
  explanation: string;
  datumRef: string;
  standard: string;
}

export const CadBlueprintViewer: React.FC = () => {
  const [activeSheet, setActiveSheet] = useState<'sheet-metal' | 'gripper-jaw' | 'sun-gear'>('sheet-metal');
  const [hoveredGDT, setHoveredGDT] = useState<GDTHoverItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showCenterlines, setShowCenterlines] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);

  const gdtCallouts: { [key: string]: GDTHoverItem } = {
    pos1: {
      code: '⌖ | ⌀0.15 Ⓜ | A | B | C',
      name: 'True Position at MMC',
      explanation: 'Locates the 4x PEM mounting hole pattern within a 0.15mm diameter cylindrical tolerance zone at Maximum Material Condition (MMC), with bonus tolerance permitted if holes are produced larger than minimum limit.',
      datumRef: 'Primary: Datum A (Base Flatness), Secondary: Datum B (Back Flange), Tertiary: Datum C (Left Edge)',
      standard: 'ASME Y14.5-2018 Section 10'
    },
    perp1: {
      code: '⟂ | 0.20 | A',
      name: 'Perpendicularity',
      explanation: 'Controls the 90° formed upright flange surface to remain perpendicular within two parallel planes 0.20mm apart relative to primary datum plane A.',
      datumRef: 'Primary: Datum A (Base mounting plane)',
      standard: 'ASME Y14.5-2018 Section 9.4'
    },
    flat1: {
      code: '⏥ | 0.10',
      name: 'Surface Flatness',
      explanation: 'Specifies that the entire bottom mounting surface must lie between two parallel planes spaced 0.10mm apart regardless of feature size.',
      datumRef: 'Self-referenced (Primary Datum A Feature)',
      standard: 'ASME Y14.5-2018 Section 8.4'
    },
    profile1: {
      code: '⌓ | 0.25 | A | B',
      name: 'Profile of a Surface',
      explanation: 'Controls the 3D contour and laser-cut lightening reliefs within a 0.25mm total bilateral boundary zone around the nominal CAD model geometry.',
      datumRef: 'Datums A & B',
      standard: 'ASME Y14.5-2018 Section 11'
    },
    runout1: {
      code: '↗ | 0.015 | A-B',
      name: 'Circular Runout',
      explanation: 'Controls coaxiality and roundness of bearing journal during 360° rotation about common datum axis A-B.',
      datumRef: 'Datum Axis A-B',
      standard: 'ISO 1101 / ASME Y14.5'
    }
  };

  return (
    <div className="w-full rounded-2xl border border-cyan-900/60 bg-slate-950/95 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Blueprint Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5 bg-slate-900/90">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Crosshair className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-slate-100">
                ASME Y14.5-2018 2D Manufacturing Drawing
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                RELEASED
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive drafting sheet with hoverable GD&T feature control frames, surface notes, and datum references.
            </p>
          </div>
        </div>

        {/* Sheet Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveSheet('sheet-metal')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
              activeSheet === 'sheet-metal' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            DWG-SM-001 (Sheet Metal)
          </button>
          <button
            onClick={() => setActiveSheet('gripper-jaw')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
              activeSheet === 'gripper-jaw' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            DWG-CNC-042 (Mechanism Jaw)
          </button>
          <button
            onClick={() => setActiveSheet('sun-gear')}
            className={`px-3 py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
              activeSheet === 'sun-gear' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            DWG-GBX-101 (Drive Gear)
          </button>
        </div>
      </div>

      {/* Drawing Viewport Container */}
      <div className="relative p-4 sm:p-6 overflow-x-auto bg-[#07111e] min-h-[560px] flex items-center justify-center">
        {/* Engineering Blueprint Grid Background */}
        <div
          className="w-full max-w-5xl rounded-xl border-2 border-cyan-800/80 bg-[#09182b] shadow-2xl p-4 sm:p-6 relative text-cyan-400 font-mono transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center top' }}
        >
          {/* Engineering Drawing Grid Pattern Accent */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none rounded-xl"
            style={{
              backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px), linear-gradient(to right, #0284c7 1px, transparent 1px), linear-gradient(to bottom, #0284c7 1px, transparent 1px)',
              backgroundSize: '20px 20px, 100px 100px, 100px 100px'
            }}
          />

          {/* Drawing Border Zone Coordinates */}
          <div className="absolute top-1 left-8 right-8 flex justify-between text-[9px] text-cyan-600 font-mono select-none">
            <span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
          </div>
          <div className="absolute bottom-1 left-8 right-8 flex justify-between text-[9px] text-cyan-600 font-mono select-none">
            <span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
          </div>
          <div className="absolute left-1 top-8 bottom-8 flex flex-col justify-between text-[9px] text-cyan-600 font-mono select-none">
            <span>A</span><span>B</span><span>C</span><span>D</span>
          </div>
          <div className="absolute right-1 top-8 bottom-8 flex flex-col justify-between text-[9px] text-cyan-600 font-mono select-none">
            <span>A</span><span>B</span><span>C</span><span>D</span>
          </div>

          {/* Top Right: Revision Block */}
          <div className="border border-cyan-700/80 bg-slate-950/80 p-2.5 rounded text-[11px] mb-4 relative z-10">
            <div className="flex items-center justify-between border-b border-cyan-800/80 pb-1 mb-1 font-bold text-cyan-300">
              <span>REVISION HISTORY</span>
              <span>ZONE: D-1</span>
            </div>
            <div className="grid grid-cols-5 gap-2 text-[10px] text-slate-300">
              <span className="font-bold text-cyan-400">REV</span>
              <span className="col-span-2 font-bold text-cyan-400">DESCRIPTION</span>
              <span className="font-bold text-cyan-400">STATUS</span>
              <span className="font-bold text-cyan-400">CHECKED</span>
              <span>A</span>
              <span className="col-span-2 text-slate-300">Calibrated bend deduction & K-factor</span>
              <span>CURRENT</span>
              <span className="text-emerald-400">APPROVED</span>
            </div>
          </div>

          {/* Main Drawing Area with Orthographic Views & Interactive GD&T Callouts */}
          <div className="relative min-h-[380px] grid grid-cols-1 md:grid-cols-12 gap-4 my-2">
            {/* Left 8 Cols: 2D Orthographic Projections */}
            <div className="md:col-span-8 border border-cyan-900/60 bg-[#061424]/90 p-4 rounded-lg relative overflow-hidden flex flex-col justify-between">
              {/* Top View / Flat Pattern */}
              <div className="relative border-b border-cyan-900/40 pb-4">
                <div className="flex items-center justify-between text-[11px] text-cyan-400 font-bold mb-2">
                  <span>TOP VIEW & FLAT PATTERN (SCALE 1:1)</span>
                  <span className="text-[10px] text-cyan-600">PROJECTION: 3RD ANGLE</span>
                </div>

                {/* SVG Technical Linework for Sheet Metal / Part */}
                <svg className="w-full h-36" viewBox="0 0 500 130">
                  {/* Outer laser cut profile */}
                  <rect x="50" y="15" width="380" height="95" rx="3" fill="none" stroke="#38bdf8" strokeWidth="2" />
                  {/* Bend lines */}
                  <line x1="120" y1="15" x2="120" y2="110" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,4" />
                  <line x1="360" y1="15" x2="360" y2="110" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,4" />
                  {/* Lightening pocket slots */}
                  <rect x="160" y="35" width="70" height="55" rx="6" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
                  <rect x="255" y="35" width="70" height="55" rx="6" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
                  {/* 4x PEM Mounting holes */}
                  <circle cx="80" cy="35" r="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="80" cy="90" r="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="400" cy="35" r="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="400" cy="90" r="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                  {/* Centerlines */}
                  {showCenterlines && (
                    <>
                      <line x1="40" y1="62.5" x2="440" y2="62.5" stroke="#ef4444" strokeWidth="1" strokeDasharray="12,3,3,3" />
                      <line x1="240" y1="5" x2="240" y2="120" stroke="#ef4444" strokeWidth="1" strokeDasharray="12,3,3,3" />
                    </>
                  )}
                  {/* Dimension callouts */}
                  {showDimensions && (
                    <>
                      <line x1="50" y1="120" x2="430" y2="120" stroke="#94a3b8" strokeWidth="1" />
                      <text x="240" y="117" fill="#94a3b8" fontSize="10" textAnchor="middle">190.00 ±0.15</text>
                      <text x="120" y="10" fill="#f59e0b" fontSize="9" textAnchor="middle">BEND UP 90° R2.5</text>
                      <text x="360" y="10" fill="#f59e0b" fontSize="9" textAnchor="middle">BEND UP 90° R2.5</text>
                    </>
                  )}
                </svg>
              </div>

              {/* Front Elevation View with GD&T Datum Blocks */}
              <div className="pt-2">
                <div className="text-[11px] text-cyan-400 font-bold mb-1">
                  FRONT ELEVATION & DATUM REFERENCE SYSTEM
                </div>
                <svg className="w-full h-24" viewBox="0 0 500 80">
                  {/* Formed U shape */}
                  <path d="M 120 10 L 120 60 L 360 60 L 360 10 L 370 10 L 370 70 L 110 70 L 110 10 Z" fill="none" stroke="#38bdf8" strokeWidth="2" />
                  {/* Datum A symbol on bottom */}
                  <rect x="230" y="70" width="20" height="8" fill="#38bdf8" />
                  <text x="240" y="76" fill="#030712" fontSize="7" fontWeight="bold" textAnchor="middle">[-A-]</text>
                  {/* Datum B symbol on left upright */}
                  <rect x="100" y="35" width="10" height="15" fill="#38bdf8" />
                  <text x="105" y="46" fill="#030712" fontSize="7" fontWeight="bold" textAnchor="middle">[-B-]</text>
                  {/* Surface finish symbol Ra 1.6 */}
                  <text x="385" y="45" fill="#38bdf8" fontSize="10">✓ Ra 1.6µm</text>
                </svg>
              </div>

              {/* Clickable / Hoverable GD&T Control Frames Placed Over Drawing */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-cyan-900/40">
                <span className="text-[10px] text-slate-400 self-center">Interactive GD&T:</span>
                <button
                  onMouseEnter={() => setHoveredGDT(gdtCallouts.pos1)}
                  onMouseLeave={() => setHoveredGDT(null)}
                  onClick={() => setHoveredGDT(gdtCallouts.pos1)}
                  className="px-2 py-1 bg-cyan-950/80 border border-cyan-500/80 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-mono rounded flex items-center gap-1 transition shadow-sm cursor-pointer"
                >
                  <span className="font-bold">⌖</span> ⌀0.15 Ⓜ | A | B | C
                </button>
                <button
                  onMouseEnter={() => setHoveredGDT(gdtCallouts.perp1)}
                  onMouseLeave={() => setHoveredGDT(null)}
                  onClick={() => setHoveredGDT(gdtCallouts.perp1)}
                  className="px-2 py-1 bg-cyan-950/80 border border-cyan-500/80 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-mono rounded flex items-center gap-1 transition shadow-sm cursor-pointer"
                >
                  <span className="font-bold">⟂</span> 0.20 | A
                </button>
                <button
                  onMouseEnter={() => setHoveredGDT(gdtCallouts.flat1)}
                  onMouseLeave={() => setHoveredGDT(null)}
                  onClick={() => setHoveredGDT(gdtCallouts.flat1)}
                  className="px-2 py-1 bg-cyan-950/80 border border-cyan-500/80 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-mono rounded flex items-center gap-1 transition shadow-sm cursor-pointer"
                >
                  <span className="font-bold">⏥</span> 0.10
                </button>
                <button
                  onMouseEnter={() => setHoveredGDT(gdtCallouts.profile1)}
                  onMouseLeave={() => setHoveredGDT(null)}
                  onClick={() => setHoveredGDT(gdtCallouts.profile1)}
                  className="px-2 py-1 bg-cyan-950/80 border border-cyan-500/80 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 text-xs font-mono rounded flex items-center gap-1 transition shadow-sm cursor-pointer"
                >
                  <span className="font-bold">⌓</span> 0.25 | A | B
                </button>
              </div>
            </div>

            {/* Right 4 Cols: Technical Notes & GD&T Live Inspection Panel */}
            <div className="md:col-span-4 flex flex-col justify-between gap-3">
              {/* GD&T Inspector Card */}
              <div className="border border-cyan-800 bg-slate-950/90 p-3.5 rounded-lg shadow-lg">
                <div className="flex items-center gap-1.5 text-cyan-300 text-xs font-bold uppercase mb-2">
                  <Info className="w-3.5 h-3.5 text-cyan-400" />
                  GD&T Feature Inspector
                </div>
                {hoveredGDT ? (
                  <div className="space-y-2 text-xs">
                    <div className="bg-cyan-950/90 border border-cyan-500 p-2 rounded text-cyan-200 font-mono font-bold text-center">
                      [ {hoveredGDT.code} ]
                    </div>
                    <div>
                      <span className="text-slate-400 font-sans block text-[11px]">Geometric Characteristic:</span>
                      <span className="text-slate-100 font-bold">{hoveredGDT.name}</span>
                    </div>
                    <div className="text-[11px] text-slate-300 leading-relaxed font-sans">
                      {hoveredGDT.explanation}
                    </div>
                    <div className="text-[10px] text-amber-300/90 font-mono">
                      {hoveredGDT.datumRef}
                    </div>
                    <div className="text-[9px] text-slate-500 font-mono">
                      Ref: {hoveredGDT.standard}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 font-sans italic py-4 text-center">
                    Hover or click any GD&T symbol or datum frame on the drawing to inspect full geometric engineering intent.
                  </div>
                )}
              </div>

              {/* Manufacturing & Fabrication General Notes */}
              <div className="border border-cyan-900/60 bg-slate-950/80 p-3 rounded-lg text-[11px] text-slate-300 space-y-1">
                <div className="font-bold text-cyan-300 uppercase text-[10px]">GENERAL DRAWING NOTES:</div>
                <p>1. UNLESS OTHERWISE SPECIFIED: DIMENSIONS IN MM, TOL ±0.15, ANGLES ±0.5°.</p>
                <p>2. MATERIAL: AL 5052-H32 PER ASTM B209 (2.50mm THK).</p>
                <p>3. FINISH: CLEAR ANODIZE MIL-A-8625 TYPE II CLASS 1.</p>
                <p>4. REMOVE ALL BURRS AND SHARP EDGES (R0.20 MAX).</p>
                <p>5. PEM HARDWARE INSTALLED PER MANUFACTURER SPECIFICATIONS.</p>
              </div>
            </div>
          </div>

          {/* ASME Standard Bottom Title Block */}
          <div className="border-2 border-cyan-700 bg-slate-950 text-slate-200 p-3 rounded-b-lg mt-3 grid grid-cols-2 md:grid-cols-6 gap-2 text-xs">
            <div className="border-r border-cyan-900/60 pr-2">
              <span className="text-[9px] text-slate-400 block">ORGANIZATION</span>
              <span className="font-bold text-cyan-300">MECHANICAL DESIGN</span>
            </div>
            <div className="border-r border-cyan-900/60 pr-2">
              <span className="text-[9px] text-slate-400 block">TITLE</span>
              <span className="font-bold text-slate-100">SHEET METAL ENCLOSURE</span>
            </div>
            <div className="border-r border-cyan-900/60 pr-2">
              <span className="text-[9px] text-slate-400 block">DRAWING NO.</span>
              <span className="font-bold font-mono text-cyan-400">DWG-ENG-001</span>
            </div>
            <div className="border-r border-cyan-900/60 pr-2">
              <span className="text-[9px] text-slate-400 block">LOCATION</span>
              <span className="font-bold text-emerald-300">HYDERABAD, INDIA</span>
            </div>
            <div className="border-r border-cyan-900/60 pr-2">
              <span className="text-[9px] text-slate-400 block">SCALE / SHEET</span>
              <span className="font-mono text-slate-200">1:1 | SHEET 1 OF 1</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 block">STANDARD / PROJECTION</span>
              <span className="font-mono text-cyan-400 text-[11px]">ASME Y14.5M 3RD ∠</span>
            </div>
          </div>
        </div>
      </div>

      {/* Blueprint Control Bar Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 px-5 py-3 bg-slate-900/90 text-xs">
        <div className="flex items-center gap-4 text-slate-300 font-mono">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showCenterlines}
              onChange={(e) => setShowCenterlines(e.target.checked)}
              className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500 bg-slate-950"
            />
            Centerlines (CL)
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showDimensions}
              onChange={(e) => setShowDimensions(e.target.checked)}
              className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500 bg-slate-950"
            />
            Linear Dimensions
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoomLevel(Math.max(0.8, zoomLevel - 0.1))}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs text-cyan-400 w-12 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={() => setZoomLevel(Math.min(1.4, zoomLevel + 0.1))}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel(1)}
            className="px-2.5 py-1 text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
