import React, { useRef, useEffect } from 'react';
import { Users, ShieldCheck, Award } from 'lucide-react';
import { GlobeHero } from './GlobeHero';

export const ChapterPage = ({ data }) => {
    const sectionRef = useRef(null);
    useEffect(() => {
        if (!window.gsap) return;
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".reveal-item", {
            y: 50,
            opacity: 0,
            stagger: 0.12,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
            }
        });
    }, [data]);

    const primaryCommittee = data.committee.filter(c => c.tier === 'primary');
    const secondaryCommittee = data.committee.filter(c => c.tier === 'secondary');

    return (
        <div ref={sectionRef} className="animate-in fade-in duration-1000">
            <GlobeHero title={data.title} subtitle={data.subtitle} />

            <section className="py-40 bg-white">
                <div className="container mx-auto px-6 md:px-10">
                    <div className="grid md:grid-cols-2 gap-20 md:gap-32">
                        <div>
                            <span className="reveal-item text-blue-600 font-black text-[11px] uppercase tracking-[0.5em] mb-10 block">Strategic Mission</span>
                            <h2 className="reveal-item text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] mb-12 tracking-tighter">Chapter <br /><span className="text-blue-600">Objectives</span></h2>
                            <div className="reveal-item w-20 h-2 bg-blue-600 rounded-full" />
                        </div>
                        <div className="space-y-12">
                            {data.objectives.map((obj, i) => (
                                <div key={i} className="reveal-item group pl-8 border-l-2 border-slate-100 hover:border-blue-600 transition-colors">
                                    <span className="text-blue-600 font-black text-2xl mb-4 block opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                                    <p className="text-lg md:text-xl font-medium text-slate-500 leading-relaxed group-hover:text-slate-800 transition-colors">{obj}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-40 border-t border-slate-100 bg-slate-50">
                <div className="container mx-auto px-6 md:px-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
                        <div>
                            <span className="reveal-item text-blue-600 font-black text-[11px] uppercase tracking-[0.5em] mb-6 block">Governance</span>
                            <h2 className="reveal-item text-5xl md:text-6xl font-black tracking-tighter leading-none text-slate-900">Council <span className="text-blue-600">Leadership</span></h2>
                        </div>
                        <Users className="reveal-item w-16 h-16 text-blue-600 opacity-20 hidden md:block" />
                    </div>

                    {/* Primary Committee (President/VP) */}
                    <div className="grid gap-6 mb-12">
                        {primaryCommittee.map((c, i) => (
                            <div key={i} className="reveal-item flex flex-col md:flex-row justify-between py-12 px-10 bg-white rounded-3xl hover:shadow-2xl hover:shadow-blue-100 transition-all border border-transparent hover:border-blue-100 group">
                                <div>
                                    <h4 className="text-3xl font-black text-slate-900 tracking-tighter mb-2 group-hover:text-blue-600 transition-colors">{c.name}</h4>
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{c.company}</p>
                                </div>
                                <div className="flex items-center gap-6 mt-6 md:mt-0">
                                    <div className="h-px w-12 bg-slate-100 group-hover:w-24 group-hover:bg-blue-600 transition-all" />
                                    <span className="font-black text-xs uppercase tracking-widest text-blue-600">{c.pos}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Secondary Committee (Secretary, Treasurer, etc.) */}
                    {secondaryCommittee.length > 0 && (
                        <div className="grid md:grid-cols-2 gap-6 mb-20">
                            {secondaryCommittee.map((c, i) => (
                                <div key={i} className="reveal-item p-10 bg-white rounded-3xl hover:shadow-xl hover:shadow-blue-50 transition-all border border-slate-100/50 hover:border-blue-100 group">
                                    <span className="font-black text-[10px] uppercase tracking-widest text-blue-600 mb-4 block">{c.pos}</span>
                                    <h4 className="text-xl font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{c.name}</h4>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{c.company}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Committee Members Grid */}
                    {data.members && data.members.length > 0 && (
                        <div className="mb-20">
                            <h3 className="reveal-item text-3xl font-black text-slate-900 mb-10 tracking-tight">Committee <span className="text-blue-600">Members</span></h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                {data.members.map((m, i) => (
                                    <div key={i} className="reveal-item p-8 bg-slate-100 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-slate-100">
                                        <h5 className="font-bold text-slate-900 mb-1">{m.name}</h5>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{m.company}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Advisory Panel */}
                    {data.advisory && data.advisory.length > 0 && (
                        <div className="pt-20 border-t border-slate-200">
                            <div className="flex items-center gap-4 mb-10">
                                <Award className="w-6 h-6 text-blue-600" />
                                <h3 className="reveal-item text-3xl font-black text-slate-900 tracking-tight">Advisory <span className="text-blue-600">Panel</span></h3>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {data.advisory.map((m, i) => (
                                    <div key={i} className="reveal-item p-6 border border-slate-200 rounded-xl hover:border-blue-200 transition-colors">
                                        <h5 className="font-bold text-slate-800 text-sm mb-1">{m.name}</h5>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">{m.company}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};
