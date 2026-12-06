import React from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero-bg.jpg';

const FACTS = [
    ['Est.', '2025'],
    ['Base', 'India'],
    ['Practice', 'Build consulting'],
    ['Network', 'Verified garages'],
];

const Hero: React.FC = () => (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">
        <img src={heroBg} alt="Tuned Society members parked on a Himalayan pass" className="absolute inset-0 w-full h-full object-cover object-[50%_78%]" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/70 via-bg-primary/10 to-bg-primary/90" />

        <div className="container-custom relative flex-1 flex flex-col justify-end pt-32 pb-10">
            <p className="eyebrow eyebrow-red mb-6">India's automotive consulting platform</p>

            <h1 className="display text-[clamp(4.5rem,19vw,17rem)] -ml-[0.04em]">
                Tuned<br /><span className="text-accent-red">Society</span>
            </h1>

            <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-8 items-end">
                <p className="max-w-xl text-lg md:text-xl text-text-primary/80 leading-snug">
                    Whether it's a track weapon, a stance show-stopper or the perfect daily — <span className="text-text-primary font-semibold">we engineer your dream.</span>
                </p>
                <div className="flex flex-wrap gap-3">
                    <button onClick={() => (window as any).openWaitlistModal?.()} className="btn btn-primary">Join the waitlist</button>
                    <Link to="/events" className="btn btn-secondary">Events</Link>
                    <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-secondary">Learn more</button>
                </div>
            </div>
        </div>

        <dl className="relative border-t border-line bg-bg-primary/70 backdrop-blur-sm">
            <div className="container-custom grid grid-cols-2 md:grid-cols-4">
                {FACTS.map(([k, v], i) => (
                    <div key={k} className={`py-4 md:py-5 ${i % 2 ? 'pl-5 border-l border-line' : ''} ${i >= 1 ? 'md:pl-6 md:border-l md:border-line' : ''}`}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">{k}</dt>
                        <dd className="font-heading font-bold uppercase text-sm md:text-base" style={{ fontStretch: '85%' }}>{v}</dd>
                    </div>
                ))}
            </div>
        </dl>
    </section>
);

export default Hero;
