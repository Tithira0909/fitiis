import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, Zap, Rocket, Target, Award
} from 'lucide-react';
import GlobeHero from './GlobeHero';
import { CHAPTERS_DATA } from '../data';

gsap.registerPlugin(ScrollTrigger);

const HomePage = ({ onNavigate }) => {
  const homeRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
        gsap.from(".home-reveal", {
            y: 60,
            opacity: 0,
            stagger: 0.15,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".vision-section",
                start: "top 80%"
            }
        });

        gsap.from(".feature-reveal", {
            scale: 0.95,
            opacity: 0,
            stagger: 0.1,
            scrollTrigger: {
                trigger: ".feature-grid",
                start: "top 80%"
            }
        });

        gsap.from(".card-reveal", {
            y: 100,
            opacity: 0,
            stagger: 0.15,
            scrollTrigger: {
                trigger: ".chapters-section",
                start: "top 75%"
            }
        });
    }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={homeRef}>
      <GlobeHero
        title={<>Digital <span className="text-blue-600">Advantage</span></>}
        subtitle="Federation of Information Technology Industry Sri Lanka"
      />

      <section className="py-20 md:py-40 bg-white vision-section">
          <div className="container mx-auto px-6 md:px-10 text-center">
              <span className="home-reveal text-blue-600 font-black text-[10px] md:text-xs uppercase tracking-[0.5em] mb-8 md:mb-12 block">Strategic Vision 2030</span>
              <h2 className="home-reveal text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.9] md:leading-[0.8] mb-12 md:mb-20 text-slate-900">
                  Leading the <br /><span className="text-blue-600">Digital Pulse</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-8 md:gap-20 max-w-5xl mx-auto mt-20 md:mt-32">
                  <div className="home-reveal p-8 md:p-12 bg-slate-50 rounded-[2rem] md:rounded-[3rem] border border-transparent hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 group">
                      <h3 className="text-5xl md:text-7xl font-black mb-4 group-hover:text-blue-600 transition-colors bg-clip-text">$15B</h3>
                      <p className="font-black text-[10px] uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-600 transition-colors">Target GDP 2030</p>
                  </div>
                  <div className="home-reveal p-8 md:p-12 bg-slate-50 rounded-[2rem] md:rounded-[3rem] border border-transparent hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 group">
                      <h3 className="text-5xl md:text-7xl font-black mb-4 group-hover:text-blue-600 transition-colors">200+</h3>
                      <p className="font-black text-[10px] uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-600 transition-colors">Industry Giants</p>
                  </div>
                  <div className="home-reveal p-8 md:p-12 bg-slate-50 rounded-[2rem] md:rounded-[3rem] border border-transparent hover:border-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 group">
                      <h3 className="text-5xl md:text-7xl font-black mb-4 group-hover:text-blue-600 transition-colors">07</h3>
                      <p className="font-black text-[10px] uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-600 transition-colors">Industry Chapters</p>
                  </div>
              </div>
          </div>
      </section>

      {/* NEW: Strategic Advantages Section */}
      <section className="py-20 md:py-40 bg-slate-900 text-white rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-6 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
          <div className="container mx-auto px-6 md:px-10 relative z-10">
              <div className="grid lg:grid-cols-2 gap-20 md:gap-32 items-center">
                  <div className="text-center lg:text-left">
                      <span className="home-reveal text-blue-500 font-black text-[10px] md:text-[11px] uppercase tracking-[0.6em] mb-6 md:mb-10 block">Why Join Us</span>
                      <h2 className="home-reveal text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8 md:mb-12">Building the <br /><span className="text-blue-500">Ecosystem.</span></h2>
                      <p className="home-reveal text-lg md:text-xl font-medium text-slate-400 leading-relaxed mb-10 md:mb-16 max-w-lg mx-auto lg:mx-0">
                          FITIS serves as the primary gateway for global technology vendors to penetrate the Sri Lankan market while elevating local firms to international standards.
                      </p>
                      <button className="home-reveal inline-flex items-center gap-4 bg-blue-600 px-8 py-4 md:px-10 md:py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-blue-600 transition-all shadow-2xl shadow-blue-500/20 hover:shadow-white/20 mx-auto lg:mx-0 group">
                          Member Benefits <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 feature-grid">
                      {[
                          { icon: <Target />, title: "Advocacy", desc: "Shaping national policy for tech growth." },
                          { icon: <Rocket />, title: "Growth", desc: "Driving $15B digital economy targets." },
                          { icon: <Zap />, title: "Innovation", desc: "Accelerating local IP and code assets." },
                          { icon: <Award />, title: "Recognition", desc: "Leading industry standard excellence." }
                      ].map((f, i) => (
                          <div key={i} className="feature-reveal p-8 md:p-10 bg-white/5 rounded-[2rem] md:rounded-[3rem] border border-white/5 hover:bg-white/10 transition-colors backdrop-blur-sm hover:backdrop-blur-md">
                              <div className="text-blue-500 mb-6 w-12 h-12 flex items-center justify-center bg-blue-500/10 rounded-2xl">{f.icon}</div>
                              <h4 className="text-xl font-black mb-2">{f.title}</h4>
                              <p className="text-sm text-slate-400 font-bold leading-relaxed">{f.desc}</p>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      </section>

      <section className="py-20 md:py-40 chapters-section">
          <div className="container mx-auto px-6 md:px-10">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-32 gap-10">
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-slate-900">Core <br /><span className="text-blue-600">Pillars</span></h2>
                  <p className="text-lg md:text-2xl font-bold text-slate-400 max-w-lg leading-snug">Seven strategic verticals architecting a resilient digital future for all Sri Lankans.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                  {Object.values(CHAPTERS_DATA).map(chapter => (
                      <div
                        key={chapter.id}
                        onClick={() => onNavigate(chapter.id)}
                        className="card-reveal group p-10 md:p-20 rounded-[3rem] md:rounded-[4.5rem] bg-slate-50 hover:bg-blue-600 transition-all duration-500 cursor-pointer overflow-hidden relative border border-slate-100 hover:border-blue-400 shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-2"
                      >
                          <div className="relative z-10 flex flex-col h-full justify-between min-h-[300px]">
                              <div>
                                <h3 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 group-hover:text-white transition-colors tracking-tighter">{chapter.title}</h3>
                                <p className="text-slate-500 text-lg md:text-xl font-bold group-hover:text-blue-100 transition-colors">{chapter.subtitle}</p>
                              </div>
                              <div className="mt-12 md:mt-20 flex items-center gap-6 group-hover:translate-x-6 transition-transform">
                                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-slate-200 group-hover:border-white flex items-center justify-center transition-colors">
                                      <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:text-white text-slate-300" />
                                  </div>
                                  <span className="font-black text-[10px] md:text-xs uppercase tracking-[0.3em] group-hover:text-white text-slate-400">Open Chapter</span>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* NEW: Recent Updates Section */}
      <section className="py-20 md:py-40 border-t border-slate-100">
          <div className="container mx-auto px-6 md:px-10">
              <div className="flex justify-between items-center mb-16 md:mb-24">
                  <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900">Industry <span className="text-blue-600">Pulse</span></h2>
                  <button className="text-blue-600 font-black text-[10px] md:text-xs uppercase tracking-widest border-b-2 border-blue-600 pb-1 hover:text-blue-800 hover:border-blue-800 transition-colors">Archive</button>
              </div>
              <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                  {[
                      { date: "June 17, 2024", title: "MoU with Samurdhi Development", tag: "Partnership" },
                      { date: "April 29, 2024", title: "National Digital Economy Strategy", tag: "Advocacy" },
                      { date: "March 22, 2024", title: "Young Computer Scientist Awards", tag: "Events" }
                  ].map((news, i) => (
                      <div key={i} className="group cursor-pointer">
                          <div className="h-56 md:h-64 bg-slate-50 rounded-[2rem] md:rounded-[3rem] mb-6 md:mb-10 overflow-hidden border border-slate-100 group-hover:border-blue-200 transition-all flex items-center justify-center relative">
                              <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-500"></div>
                              <Zap className="w-10 h-10 md:w-12 md:h-12 text-slate-200 group-hover:text-blue-600 group-hover:scale-125 transition-all duration-500" />
                          </div>
                          <span className="text-blue-600 font-black text-[10px] uppercase tracking-widest mb-3 md:mb-4 block">{news.date} — {news.tag}</span>
                          <h4 className="text-xl md:text-2xl font-black text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">{news.title}</h4>
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
};

export default HomePage;
