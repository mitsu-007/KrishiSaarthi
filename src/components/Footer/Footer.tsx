import React from 'react';
import { NavLink } from 'react-router-dom';
import { Sprout, ShieldCheck, HeartHandshake, Leaf } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#040D0A] text-white/80 pt-12 pb-8 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Col 1: Brand & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0A9F6E] flex items-center justify-center text-white shadow-md shadow-emerald-950/40 border border-emerald-400/20">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                KrishiSaarthi
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Empowering Indian farmers with data-driven crop recommendations tailored to land size, geographic region, and agricultural season.
            </p>
            <div className="flex items-center gap-3 text-xs text-white/70">
              <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                AI-Powered Platform
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                28 States Covered
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <NavLink to="/" state={{ fromNavbar: true }} className="text-white/70 hover:text-emerald-400 transition-colors">Home</NavLink>
              </li>
              <li>
                <NavLink to="/recommendation" state={{ fromNavbar: true }} className="text-white/70 hover:text-emerald-400 transition-colors">Crop Recommendation</NavLink>
              </li>
              <li>
                <NavLink to="/learning" state={{ fromNavbar: true }} className="text-white/70 hover:text-emerald-400 transition-colors">Learning Center</NavLink>
              </li>
              <li>
                <NavLink to="/about" state={{ fromNavbar: true }} className="text-white/70 hover:text-emerald-400 transition-colors">About Project</NavLink>
              </li>
              <li>
                <NavLink to="/login" state={{ fromNavbar: true }} className="text-white/70 hover:text-emerald-400 transition-colors">Farmer Login</NavLink>
              </li>
            </ul>
          </div>

          {/* Col 3: Agricultural Seasons */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Supported Seasons</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span><strong className="text-white">Kharif:</strong> Monsoon (June - Oct)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span><strong className="text-white">Rabi:</strong> Winter (Oct - March)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                <span><strong className="text-white">Zaid:</strong> Summer (March - June)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} KrishiSaarthi. All rights reserved.</p>
          <div className="flex items-center gap-1 text-white/70">
            <span>Built with care for Indian Agriculture</span>
            <HeartHandshake className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      </div>
    </footer>
  );
};
