import React from 'react';
import engineBay from '../assets/engine-bay.jpg';

const About: React.FC = () => (
    <section id="about" className="py-24 md:py-36 border-b border-line">
        <div className="container-custom grid md:grid-cols-12 gap-x-10 gap-y-14">
            <div className="md:col-span-7 reveal">
                <p className="eyebrow eyebrow-red mb-8">01 — Why we exist</p>
                <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">
                    We don't just build cars.<br />
                    We build <span className="text-accent-red">legacies.</span>
                </h2>

                <div className="mt-12 grid md:grid-cols-2 gap-8 text-text-secondary leading-relaxed">
                    <p>
                        <strong className="text-text-primary font-semibold">Tuned Society</strong> was born from a simple frustration: the gap between <em className="text-text-primary">"I want this"</em> and <em className="text-text-primary">"How do I get this?"</em>.
                    </p>
                    <p>
                        The Indian automotive scene is exploding, but finding the right parts, the right advice and, most importantly, the right mechanics is a nightmare. Forums are dead, Instagram is cluttered, and trial-and-error is expensive.
                    </p>
                    <p className="md:col-span-2 md:max-w-[34rem]">
                        We bridge that gap. We curate the best garages, decode the complex world of mods, and guide you step-by-step to your dream build. No gatekeeping. No BS. Just pure automotive passion.
                    </p>
                </div>

                <div className="mt-14 pt-6 border-t border-line flex items-baseline gap-5">
                    <span className="display text-7xl md:text-8xl text-accent-red">100%</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">Enthusiast driven</span>
                </div>
            </div>

            <figure className="md:col-span-5 reveal self-start md:sticky md:top-28" style={{ transitionDelay: '120ms' }}>
                <div className="plate relative aspect-[4/5] overflow-hidden border border-line">
                    <img src={engineBay} alt="Engine bay" className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] bg-bg-primary/80 px-2 py-1">Plate 01 / Engine bay</span>
                </div>
                <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted leading-relaxed">
                    "The details are not the details. They make the design." — Charles Eames
                </figcaption>
            </figure>
        </div>
    </section>
);

export default About;
