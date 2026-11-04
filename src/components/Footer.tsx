import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, ExternalLink, Dna } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, subParam?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Left/Middle Nav Columns + Right Map Column */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-slate-800">
          
          {/* ================= LEFT / BRAND ================= */}
          <div className="lg:col-span-4">
            <div
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer mb-4"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-slate-700 bg-white">
                <img
                  src="/assets/aistudio/a695d13e-f81c-4e9d-b540-4fac69933d35_e74163d0.png"
                  alt="OmicsLab-bd Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                OmicsLab-<span className="text-green-400">bd</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6 max-w-sm">
              From Data to Discovery. OmicsLab-bd is Bangladesh’s premier research & training hub for bioinformatics, computer-aided drug design, systems biology, and computational oncology.
            </p>

            {/* Newsletter */}
            <div className="max-w-sm">
              <div className="text-xs font-semibold text-slate-200 mb-2">
                Subscribe to OmicsLab-bd Research Dispatch
              </div>
              {subscribed ? (
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-xs font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Subscribed! Check your inbox for cohort updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 text-xs rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* ================= MIDDLE COL 1: About Us ================= */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              About Us
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('about-us')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Overview & Mission
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('community', 'admin-founder')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Founder (Abdul Kuddus)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('community', 'admin-cofounder')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Co-Founder (Sajib Ghosh)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('community', 'instructors')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Our Instructors
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('publications')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Research Publications
                </button>
              </li>
            </ul>
          </div>

          {/* ================= MIDDLE COL 2: Courses ================= */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Courses
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('courses', 'Upcoming')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Upcoming Cohorts</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses', 'Ongoing')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Ongoing Classes</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses', 'Completed')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>Completed Archives</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="hover:text-green-400 transition-colors cursor-pointer text-left font-bold"
                >
                  All Training Modules →
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => onNavigate('admin')}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 text-blue-300 hover:text-white text-[11px] font-mono border border-slate-700"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>Admin Console</span>
                </button>
              </li>
            </ul>
          </div>

          {/* ================= RIGHT COL: Contact Us & Map ================= */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Contact Us & Location
            </h4>
            
            <div className="space-y-2 text-xs text-slate-300 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <span>info@omicslab-bd.org | contact@omicslab-bd.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <span>+880 1700-000000 / +880 1800-000000</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-green-400 shrink-0 mt-0.5" />
                <span>Dhaka, Bangladesh · OmicsLab-bd Computational Research Center</span>
              </div>
            </div>

            {/* Embedded Interactive Map (Google Maps embed for Dhaka / Bangladesh) */}
            <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-md bg-slate-800 h-44 relative">
              <iframe
                title="OmicsLab-bd Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116834.00977785268!2d90.34928574163964!3d23.780777744383444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1711000000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-25 contrast-110"
              />
              <div className="absolute bottom-2 left-2 bg-slate-900/90 text-[10px] text-white px-2 py-0.5 rounded backdrop-blur-xs font-mono pointer-events-none">
                Dhaka, Bangladesh (23.8103° N, 90.4125° E)
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} OmicsLab-bd. All rights reserved. From Data to Discovery.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Research Ethics</span>
            <span className="hover:text-slate-400 cursor-pointer">Academic Honor Code</span>
            <span className="hover:text-slate-400 cursor-pointer">Privacy & Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
