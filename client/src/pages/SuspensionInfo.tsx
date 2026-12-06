import React, { useEffect } from 'react';
import PageHero from '../components/PageHero';
import suspensionImg from '../assets/services/suspension.jpg';

const SuspensionInfo: React.FC = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const solutions = [
        {
            title: "Coilover Systems",
            description: "Height-adjustable performance suspension offering the perfect balance between comfort, control, and stance."
        },
        {
            title: "Air Suspension",
            description: "Fully adjustable air setups for drivers who want flexibility—slam it when parked, raise it for real-world roads."
        },
        {
            title: "Lowering Springs",
            description: "A clean, cost-effective way to enhance stance and handling while retaining near-stock comfort."
        },
        {
            title: "Performance Shocks & Dampers",
            description: "Upgraded dampers that improve ride quality, reduce body roll, and enhance overall road feedback."
        },
        {
            title: "Sway Bars & Chassis Bracing",
            description: "Improves cornering stability and steering response by reducing flex and body movement."
        },
        {
            title: "Custom Suspension Tuning",
            description: "Ride height, preload, rebound, and damping tuned to your driving style and Indian road conditions."
        }
    ];

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary">
            <PageHero image={suspensionImg} alt="Suspension & Handling" eyebrow="Service" title={<>SUSPENSION <span className="text-accent-red">& HANDLING</span></>} sub="Where comfort meets control." />

            {/* Content Section */}
            <section className="py-20">
                <div className="container-custom max-w-4xl">

                    {/* Intro */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-heading font-bold text-text-primary mb-6 uppercase">Redefining How Your Car Feels</h2>
                        <p className="text-text-secondary leading-relaxed text-lg mb-6">
                            Suspension is where comfort meets control. It defines how your car feels on the road—how confidently it corners, how smoothly it rides, and how connected you feel behind the wheel.
                        </p>
                        <p className="text-text-secondary leading-relaxed text-lg">
                            At Tuned Society, we focus on suspension upgrades that don’t just lower your car, but genuinely improve stability, grip, and driving confidence. Whether it’s a daily driver, a weekend build, or a performance-focused machine, the right suspension setup changes everything.
                        </p>
                    </div>

                    <div className="w-full h-px bg-white/10 my-12"></div>

                    {/* Solutions Grid */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-heading font-bold text-text-primary mb-10 uppercase text-center">Suspension Solutions We Support</h2>

                        <div className="grid md:grid-cols-2 gap-6">
                            {solutions.map((solution, index) => (
                                <div key={index} className="bg-bg-card border border-white/5 p-8 rounded-xl hover:border-accent-red/30 transition-all duration-300 group">
                                    <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-accent-red transition-colors">{solution.title}</h3>
                                    <p className="text-text-secondary leading-relaxed">
                                        {solution.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-full h-px bg-white/10 my-12"></div>

                    {/* Visual/Feature Block */}
                    <div className="bg-bg-tertiary border border-white/5 p-10 rounded-xl relative overflow-hidden text-center">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-red to-transparent"></div>
                        <h3 className="text-2xl font-bold text-text-primary uppercase mb-4">Precision Setup</h3>
                        <p className="text-text-secondary max-w-2xl mx-auto">
                            We don't just bolt parts on. We align, corner balance, and damp-adjust every setup to ensure it performs exactly as intended for your specific use case.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="py-24 md:py-32 border-t border-line bg-bg-secondary">
                <div className="container-custom grid md:grid-cols-[1fr_auto] gap-10 items-end">
                    <div>
                        <p className="eyebrow eyebrow-red mb-8">Next step</p>
                        <h2 className="display text-[clamp(3rem,8vw,7rem)]">Drop It. Tune It. Drive It.</h2>
                        <p className="mt-6 text-text-secondary max-w-xl">Get the perfect stance and handling setup for your build.</p>
                    </div>
                    <button onClick={() => (window as any).openConsultationModal?.()} className="btn btn-primary !px-10 !py-5">Get A Suspension Quote</button>
                </div>
            </section>
        </div>
    );
};

export default SuspensionInfo;
