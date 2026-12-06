import React, { useEffect } from 'react';
import PageHero from '../components/PageHero';
import brakesImg from '../assets/services/brakes.jpg';

const BrakingInfo: React.FC = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const upgrades = [
        {
            title: "Performance Brake Pads",
            description: "High-friction compounds that provide stronger bite, better heat tolerance, and consistent braking performance."
        },
        {
            title: "Upgraded Brake Discs / Rotors",
            description: "Slotted and drilled rotors improve heat dissipation, reduce brake fade, and enhance braking response."
        },
        {
            title: "Big Brake Kits (BBK)",
            description: "Larger calipers and rotors designed for high-performance applications, offering superior stopping power and thermal stability."
        },
        {
            title: "Steel-Braided Brake Lines",
            description: "Reduce brake line expansion under pressure, resulting in firmer pedal feel and improved modulation."
        },
        {
            title: "High-Performance Brake Fluid",
            description: "Higher boiling-point fluids that maintain braking efficiency during aggressive driving and extended use."
        }
    ];



    return (
        <div className="min-h-screen bg-bg-primary text-text-primary">
            <PageHero image={brakesImg} alt="Braking Systems" eyebrow="Service" title={<>BRAKING <span className="text-accent-red">SYSTEMS</span></>} sub="Control the power." />

            {/* Content Section */}
            <section className="py-20">
                <div className="container-custom max-w-4xl">

                    {/* Intro */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-heading font-bold text-text-primary mb-6 uppercase">Safety. Confidence. Consistency.</h2>
                        <p className="text-text-secondary leading-relaxed text-lg mb-6">
                            Power is only as effective as the ability to control it. A well-engineered braking system is critical for safety, confidence, and consistent performance under all driving conditions.
                        </p>
                        <p className="text-text-secondary leading-relaxed text-lg">
                            At Tuned Society, braking upgrades are designed to deliver reliable stopping power, improved pedal feel, and resistance to brake fade — whether for daily driving, spirited runs, or performance-focused builds.
                        </p>
                    </div>

                    <div className="w-full h-px bg-white/10 my-12"></div>

                    {/* Upgrades Grid */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-heading font-bold text-text-primary mb-10 uppercase text-center">Braking Upgrades</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {upgrades.map((mod, index) => (
                                <div key={index} className="bg-bg-card border border-white/5 p-8 rounded-xl hover:border-accent-red/30 transition-all duration-300 group">
                                    <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-accent-red transition-colors">{mod.title}</h3>
                                    <p className="text-text-secondary leading-relaxed text-sm">
                                        {mod.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Focus Areas & Why Upgrade */}
                    <div className="grid md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-bg-tertiary p-8 rounded-xl border border-white/5">
                            <h3 className="text-xl font-heading font-bold text-text-primary mb-6 uppercase">Focus Areas</h3>
                            <ul className="space-y-4">
                                {['Caliper size and piston configuration', 'Rotor diameter and ventilation', 'Pad compound selection', 'Heat management and cooling', 'Proper brake bias and balance'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-text-secondary text-sm">
                                        <span className="text-accent-red font-bold">➤</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-bg-tertiary p-8 rounded-xl border border-white/5">
                            <h3 className="text-xl font-heading font-bold text-text-primary mb-6 uppercase">Why Upgrade?</h3>
                            <ul className="space-y-4">
                                {['Shorter stopping distances', 'Improved pedal feel and consistency', 'Reduced brake fade under hard use', 'Better control during high-speed driving', 'Increased safety and confidence'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-text-secondary text-sm">
                                        <span className="text-accent-red font-bold">➤</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>



                    {/* Philosophy */}
                    <div className="bg-gradient-to-r from-bg-card to-bg-tertiary p-10 rounded-xl text-center border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-accent-red"></div>
                        <h2 className="text-xl font-heading font-bold text-text-primary mb-4 uppercase">The Tuned Society Approach</h2>
                        <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
                            Every braking upgrade is planned to match your vehicle’s performance level, tyre setup, and intended use. We prioritise balance, reliability, and real-world performance — not overkill.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="py-24 md:py-32 border-t border-line bg-bg-secondary">
                <div className="container-custom grid md:grid-cols-[1fr_auto] gap-10 items-end">
                    <div>
                        <p className="eyebrow eyebrow-red mb-8">Next step</p>
                        <h2 className="display text-[clamp(3rem,8vw,7rem)]">Stop With Confidence.</h2>
                        <p className="mt-6 text-text-secondary max-w-xl">Upgrade your braking system for safety, performance, and peace of mind.</p>
                    </div>
                    <button onClick={() => (window as any).openConsultationModal?.()} className="btn btn-primary !px-10 !py-5">Get A Brake Quote</button>
                </div>
            </section>
        </div>
    );
};

export default BrakingInfo;
