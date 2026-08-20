import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, Mail, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Me', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'CAD Profile', href: '#cad-profile' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-[#0f172a] text-white border-b-4 border-[#3b82f6] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-8 h-8 bg-[#3b82f6] text-white flex items-center justify-center font-bold text-xs font-mono rounded">
            CAD
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-[#3b82f6] transition-colors font-mono">
              Mechanical Design Engineer
            </span>
            <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase tracking-wider">
              Creo • AutoCAD • SolidWorks
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold uppercase tracking-widest font-mono">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`transition-colors py-1 ${
                  isActive
                    ? 'text-[#3b82f6] border-b-2 border-[#3b82f6] font-bold'
                    : 'text-slate-300 hover:text-[#3b82f6]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={onOpenResume}
            className="px-3.5 py-1.5 text-xs font-bold font-mono uppercase bg-slate-800 hover:bg-slate-700 text-white rounded border border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5 text-[#3b82f6]" />
            <span>CV / Resume</span>
          </button>
          <a
            href="#contact"
            className="px-4 py-1.5 text-xs font-bold font-mono uppercase bg-[#3b82f6] hover:bg-blue-600 text-white rounded transition flex items-center gap-1.5 shadow-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded bg-slate-800 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f172a] border-t border-slate-800 px-4 pt-3 pb-6 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-xs font-bold uppercase tracking-widest font-mono text-slate-300 hover:text-[#3b82f6] hover:bg-slate-800 rounded flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-800">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
                className="w-full py-2 text-xs font-bold font-mono uppercase text-white bg-slate-800 border border-slate-700 rounded flex items-center justify-center gap-1.5"
              >
                <FileDown className="w-3.5 h-3.5 text-[#3b82f6]" />
                Resume
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 text-xs font-bold font-mono uppercase text-white bg-[#3b82f6] rounded flex items-center justify-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
