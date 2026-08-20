import React, { useState } from 'react';
import { MapPin, Send, CheckCircle2, Layers, Wrench, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Sheet Metal Enclosure Design',
    cadRequirement: 'Creo / SolidWorks / AutoCAD',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }, 600);
  };

  return (
    <section id="contact" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest font-mono block mb-1">
            07 // Engineering Inquiries
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f172a] uppercase tracking-tight font-mono">
            Contact & Engineering Consultation
          </h2>
        </div>

        {/* Contact Form & Location Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: Contact Details & Standards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-5">
              <h3 className="font-mono text-base font-bold text-[#0f172a] uppercase tracking-wider">
                Engineering Information
              </h3>

              <div className="space-y-3">
                {/* Location */}
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-50 text-[#3b82f6] flex items-center justify-center font-bold">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Location</span>
                    <span className="font-mono text-xs text-[#0f172a] font-semibold">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                {/* Focus */}
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-50 text-[#3b82f6] flex items-center justify-center font-bold">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">CAD Platforms</span>
                    <span className="font-mono text-xs text-[#0f172a] font-semibold">Creo • AutoCAD • SolidWorks</span>
                  </div>
                </div>

                {/* Discipline */}
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-50 text-[#3b82f6] flex items-center justify-center font-bold">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Specialization</span>
                    <span className="font-mono text-xs text-[#0f172a] font-semibold">3D CAD Modelling & Sheet Metal Design</span>
                  </div>
                </div>

                {/* Standards */}
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-50 text-[#3b82f6] flex items-center justify-center font-bold">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Documentation</span>
                    <span className="font-mono text-xs text-[#0f172a] font-semibold">ASME Y14.5 & ISO Manufacturing Drawings</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Inquiry / RFQ Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
              <h3 className="font-mono text-base font-bold text-[#0f172a] uppercase tracking-wider mb-1">
                Send Project Inquiry
              </h3>
              <p className="text-xs text-slate-500 mb-6 font-sans">
                Submit your engineering specifications or project requirements for 3D CAD modeling, sheet metal design, or manufacturing drawings.
              </p>

              {isSubmitted ? (
                <div className="p-8 text-center bg-slate-50 border border-emerald-300 rounded-xl space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-mono text-base font-bold text-[#0f172a]">
                    Inquiry Submitted Successfully
                  </h4>
                  <p className="text-xs text-slate-600 max-w-md mx-auto font-sans leading-relaxed">
                    Thank you, <strong className="text-[#0f172a]">{formData.name}</strong>. Your message regarding <strong className="text-[#3b82f6]">{formData.projectType}</strong> has been received.
                  </p>
                  <button
                    onClick={() => { setIsSubmitted(false); setFormData({ ...formData, message: '' }); }}
                    className="px-4 py-2 text-xs font-mono font-bold uppercase bg-[#0f172a] text-white rounded hover:bg-[#1e293b] transition cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-[#3b82f6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@domain.com"
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-[#3b82f6]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                        Project Category
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#3b82f6]"
                      >
                        <option value="Sheet Metal Enclosure Design">Sheet Metal Enclosure Design</option>
                        <option value="3D CAD Modelling & Assembly">3D CAD Modelling & Assembly</option>
                        <option value="Manufacturing Drawings (GD&T)">Manufacturing Drawings (GD&T)</option>
                        <option value="Mechanical Mechanism Design">Mechanical Mechanism Design</option>
                        <option value="DFM / DFA Engineering Review">DFM / DFA Engineering Review</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                        Preferred CAD Software
                      </label>
                      <select
                        value={formData.cadRequirement}
                        onChange={(e) => setFormData({ ...formData, cadRequirement: e.target.value })}
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] focus:outline-none focus:border-[#3b82f6]"
                      >
                        <option value="Creo (PTC Creo Parametric)">PTC Creo Parametric</option>
                        <option value="AutoCAD Mechanical">Autodesk AutoCAD</option>
                        <option value="SolidWorks">Dassault SolidWorks</option>
                        <option value="Neutral (STEP / IGES / DXF)">Neutral (STEP / IGES / DXF)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-600 mb-1 font-semibold">
                      Engineering Requirements / Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline hardware requirements, tolerances, material constraints, or project details..."
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-[#3b82f6]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 text-xs font-mono font-bold uppercase text-white bg-[#0f172a] hover:bg-[#1e293b] rounded transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
