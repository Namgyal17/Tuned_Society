import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import tuningImg from '../assets/services/tuning.jpg';
import suspensionImg from '../assets/services/suspension.jpg';
import wheelsImg from '../assets/services/wheels.jpg';
import exhaustImg from '../assets/services/exhaust.jpg';
import aestheticsImg from '../assets/services/aesthetics.jpg';
import brakesImg from '../assets/services/brakes.jpg';

const services = [
    { title: 'Performance Tuning', to: '/performance-tuning', image: tuningImg, description: 'ECU remaps, piggybacks and standalone management for maximum power and efficiency.', tags: ['ECU Remap', 'Stage 1/2/3', 'Dyno Tuning'] },
    { title: 'Suspension & Handling', to: '/suspension-handling', image: suspensionImg, description: "Coilovers, lowering springs and chassis bracing to make your car handle like it's on rails.", tags: ['Coilovers', 'Air Suspension', 'Sway Bars'] },
    { title: 'Wheels & Tires', to: '/wheels-tires', image: wheelsImg, description: 'The perfect fitment. Flow-formed wheels, sticky tires and precision alignment.', tags: ['Alloys', 'Semi-Slicks', 'Stance Setup'] },
    { title: 'Exhaust Systems', to: '/exhaust-systems', image: exhaustImg, description: 'Headers, valvetronic systems and cat-backs for that perfect auditory experience.', tags: ['Full System', 'Downpipes', 'Valvetronic'] },
    { title: 'Aesthetics & Aero', to: '/aesthetics-aero', image: aestheticsImg, description: 'Body kits, spoilers, diffusers and wraps to turn heads at every signal.', tags: ['Body Kits', 'Wraps', 'Carbon Fiber'] },
    { title: 'Braking Systems', to: '/braking-systems', image: brakesImg, description: 'Big brake kits, slotted rotors and performance pads for confident stopping power.', tags: ['Big Brake Kits', 'Steel Lines', 'Ceramic Pads'] },
];

const Services: React.FC = () => {
    const [active, setActive] = useState(0);

    return (
        <section id="services" className="py-24 md:py-36 border-b border-line">
            <div className="container-custom">
                <div className="reveal mb-14 md:mb-20">
                    <p className="eyebrow eyebrow-red mb-8">02 — Services</p>
                    <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Our <span className="text-accent-red">experience</span></h2>
                    <p className="mt-6 text-text-secondary max-w-md">What we can help you build. Six disciplines, one plan.</p>
                </div>

                <div className="grid lg:grid-cols-12 gap-10">
                    <ol className="lg:col-span-7 border-t border-line reveal">
                        {services.map((s, i) => (
                            <li key={s.title} className="border-b border-line">
                                <Link
                                    to={s.to}
                                    onMouseEnter={() => setActive(i)}
                                    onFocus={() => setActive(i)}
                                    className="group grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[4rem_1fr_auto] items-start gap-4 py-6 md:py-8"
                                >
                                    <span className="font-mono text-xs text-text-muted pt-2 md:pt-3 group-hover:text-accent-red transition-colors">0{i + 1}</span>
                                    <div>
                                        <h3 className="display text-4xl md:text-6xl transition-transform duration-300 group-hover:translate-x-2">{s.title}</h3>
                                        <p className="mt-3 text-text-secondary text-sm max-w-md">{s.description}</p>
                                        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                                            {s.tags.map(t => <span key={t} className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">{t}</span>)}
                                        </div>
                                        <img src={s.image} alt="" className="lg:hidden mt-5 w-full aspect-[16/9] object-cover grayscale" loading="lazy" />
                                    </div>
                                    <span className="font-mono text-xl pt-1 md:pt-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-red">→</span>
                                </Link>
                            </li>
                        ))}
                    </ol>

                    <div className="hidden lg:block lg:col-span-5">
                        <div className="sticky top-28 aspect-[4/5] overflow-hidden border border-line">
                            {services.map((s, i) => (
                                <img
                                    key={s.title} src={s.image} alt={s.title} loading="lazy"
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                                />
                            ))}
                            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                                <span>Plate 0{active + 1}</span><span>{services[active].title}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
