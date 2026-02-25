import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users } from 'lucide-react';
import GlobeHero from './GlobeHero';

gsap.registerPlugin(ScrollTrigger);

const ChapterPage = ({ data }) => {
    const sectionRef = useRef(null);
    useEffect(() => {
        let ctx = gsap.context(() => {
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
        }, sectionRef);

        return () => ctx.revert();
    }, [data]);

    return (
        <div ref={sectionRef} className="animate-in fade-in duration-1000">
            <GlobeHero title={data.title} subtitle={data.subtitle} />

            <section className="py-20 md:py-40 bg-white">
                <div className="container mx-auto px-6 md:px-10">
                    <div className="grid md:grid-cols-2 gap-16 md:gap-32">
                        <div>
                            <span className="reveal-item text-blue-600 font-black text-[10px] md:text-[11px] uppercase tracking-[0.5em] mb-8 md:mb-10 block">Strategic Mission</span>
                            <h2 className="reveal-item text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] mb-10 md:mb-12 tracking-tighter">Chapter <br /><span className="text-blue-600">Objectives</span></h2>
                            <div className="reveal-item w-20 h-2 bg-blue-600 rounded-full" />
                        </div>
                        <div className="space-y-12 md:space-y-16">
                            {data.objectives.map((obj, i) => (
                                <div key={i} className="reveal-item group">
                                    <span className="text-blue-600 font-black text-4xl md:text-5xl mb-4 md:mb-6 block opacity-10 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                                    <p className="text-lg md:text-2xl font-bold text-slate-500 leading-snug group-hover:text-blue-600 transition-colors">{obj}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-40 border-t border-slate-100 bg-slate-50">
                <div className="container mx-auto px-6 md:px-10">
                    <div className="flex justify-between items-end mb-16 md:mb-24">
                        <h2 className="reveal-item text-4xl md:text-6xl font-black tracking-tighter leading-none text-slate-900">Council <span className="text-blue-600">Leadership</span></h2>
                        <Users className="reveal-item w-12 h-12 md:w-16 md:h-16 text-blue-600 opacity-20" />
                    </div>
                    <div className="grid gap-4 md:gap-1">
                        {data.committee.map((c, i) => (
                            <div key={i} className="reveal-item flex flex-col md:flex-row justify-between py-8 md:py-12 px-6 md:px-8 bg-white rounded-3xl mb-4 hover:shadow-2xl hover:shadow-blue-100 transition-all border border-transparent hover:border-blue-100 group transform hover:-translate-y-1 duration-300">
                                <div>
                                    <h4 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter mb-1 group-hover:text-blue-600 transition-colors">{c.name}</h4>
                                    <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest">{c.company}</p>
                                </div>
                                <div className="flex items-center gap-6 mt-6 md:mt-0">
                                    <div className="h-px w-12 bg-slate-100 group-hover:w-24 group-hover:bg-blue-600 transition-all" />
                                    <span className="font-black text-[10px] md:text-xs uppercase tracking-widest text-blue-600">{c.pos}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ChapterPage;
