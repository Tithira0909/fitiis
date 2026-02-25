import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CHAPTERS_DATA } from '../data';

/**
 * UTILITY: Load External Scripts
 * Unified loader for GSAP, Three.js, and Lenis via CDN.
 */
const useExternalScripts = (urls) => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let count = 0;
    const handleLoad = () => {
      count++;
      if (count === urls.length) setLoaded(true);
    };

    urls.forEach(url => {
      if (document.querySelector(`script[src="${url}"]`)) {
        handleLoad();
        return;
      }
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = handleLoad;
      document.body.appendChild(script);
    });
  }, [urls]);
  return loaded;
};

export const Layout = ({ children, onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lenisScripts = useExternalScripts(['https://unpkg.com/@studio-freight/lenis@1.0.42/dist/lenis.min.js']);

  useEffect(() => {
    if (!lenisScripts || !window.Lenis) return;
    const lenis = new window.Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      lerp: 0.1
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, [lenisScripts]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 py-5 px-10 flex justify-between items-center transition-all duration-300">
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">F</div>
          <span className="font-black text-2xl tracking-tighter text-blue-600">FITIS</span>
        </div>

        <div className="hidden lg:flex items-center gap-12 text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">
          <button onClick={() => onNavigate('home')} className={`hover:text-blue-600 transition ${currentPage === 'home' ? 'text-blue-600' : ''}`}>Vision</button>
          <div className="relative group">
            <button className={`hover:text-blue-600 transition flex items-center gap-1 ${currentPage !== 'home' ? 'text-blue-600' : ''}`}>Chapters</button>
            <div className="absolute top-full right-0 mt-4 w-72 bg-white border border-slate-100 shadow-2xl rounded-2xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              {Object.keys(CHAPTERS_DATA).map(key => (
                <button
                  key={key}
                  onClick={() => onNavigate(key)}
                  className="w-full text-left p-4 hover:bg-blue-50 rounded-xl text-slate-500 hover:text-blue-600 transition font-bold text-xs"
                >
                  {CHAPTERS_DATA[key].title} Chapter
                </button>
              ))}
            </div>
          </div>
          <button className="hover:text-blue-600 transition">News</button>
          <button className="bg-blue-600 text-white px-10 py-3.5 rounded-full hover:bg-blue-700 transition shadow-xl shadow-blue-100 font-black text-[10px] tracking-widest uppercase">Contact</button>
        </div>

        <button className="lg:hidden p-2 text-blue-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 bg-white transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-500 lg:hidden p-12 pt-32`}>
        <div className="flex flex-col gap-10 text-4xl font-black tracking-tighter text-blue-600">
          <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }}>Vision</button>
          {Object.keys(CHAPTERS_DATA).map(key => (
            <button key={key} onClick={() => { onNavigate(key); setIsMenuOpen(false); }}>{CHAPTERS_DATA[key].title}</button>
          ))}
        </div>
      </div>

      <main>{children}</main>

      <footer className="bg-slate-50 border-t border-slate-100 py-32 mt-32">
          <div className="container mx-auto px-10">
              <div className="flex flex-col md:flex-row justify-between items-start gap-20">
                  <div className="max-w-md">
                      <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-200">F</div>
                        <span className="text-4xl font-black tracking-tighter text-blue-600">FITIS</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-500 leading-tight">Leading Sri Lanka's industry toward the <span className="text-blue-600">2030 digital advantage.</span></p>
                  </div>
                  <div className="grid grid-cols-2 gap-20">
                      <div>
                          <h5 className="font-black text-[10px] uppercase tracking-[0.4em] mb-8 text-blue-600">Chapters</h5>
                          <div className="flex flex-col gap-4 text-sm font-bold text-slate-400">
                              <p className="hover:text-blue-600 cursor-pointer transition">Software</p>
                              <p className="hover:text-blue-600 cursor-pointer transition">Infrastructure</p>
                              <p className="hover:text-blue-600 cursor-pointer transition">Education</p>
                              <p className="hover:text-blue-600 cursor-pointer transition">Digital</p>
                          </div>
                      </div>
                      <div>
                          <h5 className="font-black text-[10px] uppercase tracking-[0.4em] mb-8 text-blue-600">Connect</h5>
                          <div className="flex flex-col gap-4 text-sm font-bold text-slate-400">
                              <p className="hover:text-blue-600 cursor-pointer transition">LinkedIn</p>
                              <p className="hover:text-blue-600 cursor-pointer transition">Twitter</p>
                              <p className="hover:text-blue-600 cursor-pointer transition">Email Support</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </footer>
    </div>
  );
};
