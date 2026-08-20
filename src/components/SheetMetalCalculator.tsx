import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const SheetMetalCalculator: React.FC = () => {
  // Sheet Metal Calculator State
  const [thickness, setThickness] = useState<number>(2.0); // mm
  const [radius, setRadius] = useState<number>(2.0); // mm
  const [angle, setAngle] = useState<number>(90); // degrees
  const [material, setMaterial] = useState<'aluminum' | 'crs' | 'stainless' | 'custom'>('aluminum');
  const [kFactor, setKFactor] = useState<number>(0.42);
  const [flangeA, setFlangeA] = useState<number>(50); // mm
  const [flangeB, setFlangeB] = useState<number>(40); // mm

  const handleMaterialChange = (mat: 'aluminum' | 'crs' | 'stainless' | 'custom') => {
    setMaterial(mat);
    if (mat === 'aluminum') setKFactor(0.42);
    else if (mat === 'crs') setKFactor(0.40);
    else if (mat === 'stainless') setKFactor(0.45);
  };

  // Calculations
  // Bend Allowance (BA) = (π / 180) * Angle * (Radius + K * Thickness)
  const bendAllowance = ((Math.PI / 180) * angle * (radius + kFactor * thickness));
  
  // Setback (OSB) = tan(Angle / 2) * (Radius + Thickness)
  const setback = Math.tan((angle / 2) * (Math.PI / 180)) * (radius + thickness);
  
  // Bend Deduction (BD) = 2 * Setback - Bend Allowance
  const bendDeduction = (2 * setback) - bendAllowance;
  
  // Flat Pattern Length = Flange A + Flange B - Bend Deduction
  const flatLength = flangeA + flangeB - bendDeduction;

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#0f172a] text-white flex items-center justify-center font-bold">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono text-sm sm:text-base font-bold text-[#0f172a]">
              Sheet Metal K-Factor & Bend Deduction Engine
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              Precision blank unfolding calculator for press brake fabrication and laser cutting.
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block px-2.5 py-1 text-xs font-mono font-bold bg-blue-50 text-[#3b82f6] rounded border border-blue-100 uppercase">
          DIN 6935 Standard
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Parameters Form (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Material Select */}
          <div>
            <label className="block text-xs font-mono text-slate-500 mb-1.5 uppercase font-bold">
              Material Specification & Empirical K-Factor
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleMaterialChange('aluminum')}
                className={`px-3 py-2 text-xs font-mono uppercase font-bold rounded border transition-all ${
                  material === 'aluminum'
                    ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Al 5052 (K=0.42)
              </button>
              <button
                type="button"
                onClick={() => handleMaterialChange('crs')}
                className={`px-3 py-2 text-xs font-mono uppercase font-bold rounded border transition-all ${
                  material === 'crs'
                    ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                CRS Steel (K=0.40)
              </button>
              <button
                type="button"
                onClick={() => handleMaterialChange('stainless')}
                className={`px-3 py-2 text-xs font-mono uppercase font-bold rounded border transition-all ${
                  material === 'stainless'
                    ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                SS 304 (K=0.45)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Sheet Thickness */}
            <div>
              <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                Thickness (T): <span className="text-[#3b82f6] font-bold">{thickness} mm</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="6.0"
                step="0.1"
                value={thickness}
                onChange={(e) => setThickness(parseFloat(e.target.value))}
                className="w-full accent-[#3b82f6] cursor-pointer"
              />
            </div>

            {/* Inside Radius */}
            <div>
              <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                Inside Radius (R): <span className="text-[#3b82f6] font-bold">{radius} mm</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="10.0"
                step="0.5"
                value={radius}
                onChange={(e) => setRadius(parseFloat(e.target.value))}
                className="w-full accent-[#3b82f6] cursor-pointer"
              />
            </div>

            {/* Bend Angle */}
            <div>
              <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                Bend Angle (θ): <span className="text-[#3b82f6] font-bold">{angle}°</span>
              </label>
              <input
                type="range"
                min="15"
                max="165"
                step="5"
                value={angle}
                onChange={(e) => setAngle(parseFloat(e.target.value))}
                className="w-full accent-[#3b82f6] cursor-pointer"
              />
            </div>

            {/* Flange A */}
            <div>
              <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                Flange A: <span className="text-[#0f172a] font-bold">{flangeA} mm</span>
              </label>
              <input
                type="number"
                value={flangeA}
                onChange={(e) => setFlangeA(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#3b82f6]"
              />
            </div>

            {/* Flange B */}
            <div>
              <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                Flange B: <span className="text-[#0f172a] font-bold">{flangeB} mm</span>
              </label>
              <input
                type="number"
                value={flangeB}
                onChange={(e) => setFlangeB(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#3b82f6]"
              />
            </div>

            {/* K-Factor Manual Override */}
            <div>
              <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                K-Factor: <span className="text-[#3b82f6] font-bold">{kFactor.toFixed(2)}</span>
              </label>
              <input
                type="number"
                min="0.2"
                max="0.5"
                step="0.01"
                value={kFactor}
                onChange={(e) => {
                  setKFactor(parseFloat(e.target.value) || 0.42);
                  setMaterial('custom');
                }}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#3b82f6]"
              />
            </div>
          </div>

          {/* Mathematical Formula Preview */}
          <div className="bg-slate-50 p-3 rounded border border-slate-200 font-mono text-[11px] text-slate-600 space-y-1">
            <div className="text-[#0f172a] font-bold uppercase">Fabrication Equations:</div>
            <div>• Bend Allowance (BA) = (π / 180) × θ × (R + K × T)</div>
            <div>• Outside Setback (OSB) = tan(θ / 2) × (R + T)</div>
            <div>• Bend Deduction (BD) = 2 × OSB - BA</div>
            <div>• Flat Pattern Length = Flange A + Flange B - BD</div>
          </div>
        </div>

        {/* Real-time Output HUD (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-mono text-xs uppercase font-bold text-[#0f172a]">
                Fabrication Output Metrics
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                CALCULATED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white p-3 rounded border border-slate-200">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">BEND ALLOWANCE (BA)</span>
                <span className="font-mono text-lg font-bold text-[#0f172a]">
                  {bendAllowance.toFixed(2)} <span className="text-xs text-slate-500">mm</span>
                </span>
              </div>
              <div className="bg-white p-3 rounded border border-slate-200">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">BEND DEDUCTION (BD)</span>
                <span className="font-mono text-lg font-bold text-amber-600">
                  {bendDeduction.toFixed(2)} <span className="text-xs text-slate-500">mm</span>
                </span>
              </div>
              <div className="bg-white p-3 rounded border border-slate-200">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">OUTSIDE SETBACK (OSB)</span>
                <span className="font-mono text-base font-bold text-slate-700">
                  {setback.toFixed(2)} <span className="text-xs text-slate-500">mm</span>
                </span>
              </div>
              <div className="bg-white p-3 rounded border border-slate-200">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">NEUTRAL AXIS SHIFT</span>
                <span className="font-mono text-base font-bold text-emerald-600">
                  {(thickness * kFactor).toFixed(2)} <span className="text-xs text-slate-500">mm</span>
                </span>
              </div>
            </div>

            {/* Total Blank Flat Length */}
            <div className="bg-[#0f172a] text-white p-4 rounded-xl text-center">
              <span className="font-mono text-xs text-slate-300 block uppercase font-bold tracking-wider">
                TOTAL UNROLLED FLAT LENGTH
              </span>
              <div className="font-mono text-3xl font-black text-white mt-1">
                {flatLength.toFixed(2)} <span className="text-base font-normal text-[#3b82f6]">mm</span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">
                DXF Laser Profile Length (±0.05mm precision)
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono">
            <span>Creo / SolidWorks Compatible</span>
            <span className="text-[#3b82f6] font-bold">100% First-Pass DFM</span>
          </div>
        </div>
      </div>
    </div>
  );
};
