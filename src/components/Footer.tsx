'use client';

interface SiteSettings {
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
}

interface FooterProps {
  settings?: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer id="contact" className="w-full bg-slate-950 border-t border-white/10 text-slate-400 pt-20 pb-10 relative mt-16">
      {/* SVG Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-30 pointer-events-none -translate-y-[99%]">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]">
          <path 
            d="M 0 50 Q 50 0 100 50 T 200 50 T 300 50 T 400 50 T 500 50 T 600 50 T 700 50 T 800 50 T 900 50 T 1000 50 L 1000 100 L 0 100 Z" 
            className="fill-slate-950"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand & Desc */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/jdcalogo.png" 
                alt="JDCA Logo" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">JDCA</h2>
                <h3 className="text-xs font-semibold text-[#DF301C] uppercase tracking-widest">
                  Jabalpur Division Cricket Association
                </h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-8">
              The official digital presence of Jabalpur Division Cricket Association. Dedicated to developing and promoting cricket across the Jabalpur Division.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              {settings?.facebookUrl && (
                <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#DF301C] hover:text-white transition-all hover:scale-110 shadow-lg" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
              )}
              {settings?.instagramUrl && (
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#DF301C] hover:text-white transition-all hover:scale-110 shadow-lg" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              )}
              {settings?.twitterUrl && (
                <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#DF301C] hover:text-white transition-all hover:scale-110 shadow-lg" aria-label="X (Twitter)">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
              )}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#DF301C] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#DF301C] transition-colors">About</a></li>
              <li><a href="#cricket" className="hover:text-[#DF301C] transition-colors">Cricket</a></li>
              <li><a href="#tournaments" className="hover:text-[#DF301C] transition-colors">Tournaments</a></li>
              <li><a href="#players" className="hover:text-[#DF301C] transition-colors">Players</a></li>
              <li><a href="#officials" className="hover:text-[#DF301C] transition-colors">Officials</a></li>
              <li><a href="#venues" className="hover:text-[#DF301C] transition-colors">Venues</a></li>
            </ul>
          </div>

          {/* Match Center */}
          <div>
            <h4 className="text-white font-bold mb-6">Match Center</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#fixtures" className="hover:text-[#DF301C] transition-colors">Fixtures</a></li>
              <li><a href="#results" className="hover:text-[#DF301C] transition-colors">Results</a></li>
              <li><a href="#live" className="hover:text-[#DF301C] transition-colors">Live Scores</a></li>
              <li><a href="#tournaments" className="hover:text-[#DF301C] transition-colors">Tournaments</a></li>
            </ul>
          </div>

          {/* Contact & Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex flex-col">
                <span className="text-xs uppercase text-slate-500 mb-1">Office Address</span>
                <span className="whitespace-pre-wrap">{settings?.address || 'Jabalpur, Madhya Pradesh\nIndia'}</span>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase text-slate-500 mb-1">Email</span>
                <a href={`mailto:${settings?.contactEmail || 'contact@jdca.example.com'}`} className="hover:text-[#DF301C] transition-colors">{settings?.contactEmail || 'contact@jdca.example.com'}</a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase text-slate-500 mb-1">Phone</span>
                <a href={`tel:${settings?.contactPhone || '+910000000000'}`} className="hover:text-[#DF301C] transition-colors">{settings?.contactPhone || '+91 0000 000000'}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 Jabalpur Division Cricket Association. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Notices</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
