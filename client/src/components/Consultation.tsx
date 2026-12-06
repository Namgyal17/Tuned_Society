import React from 'react';
import garageBg from '../assets/garage-bg.jpg';

const partners = [
    { name: 'Wheelerz Hub', logo: '/images/garages/wheelerz-hub.png' },
    { name: 'Boost Nation', logo: '/images/garages/boost-nation.png' },
    { name: 'Carbonize', logo: '/images/garages/carbonize.png' },
    { name: 'Zerospot', logo: '/images/garages/zerospot.png' },
    { name: 'H20 Car Wash', logo: '/images/garages/h20-car-wash.png' },
];

const Row: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
    <ul className="flex items-center shrink-0 animate-scroll" aria-hidden={hidden}>
        {partners.map(p => (
            <li key={p.name} className="mx-10">
                <img src={p.logo} alt={hidden ? '' : p.name} className="h-11 w-auto max-w-none object-contain opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
            </li>
        ))}
    </ul>
);

const Consultation: React.FC = () => (
    <section id="consultation" className="border-b border-line">
        <div className="relative overflow-hidden">
            <img src={garageBg} alt="" className="absolute inset-0 w-full h-full object-cover object-[50%_78%] opacity-45" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/30 to-bg-primary" />
            <div className="container-custom relative py-28 md:py-44">
                <p className="eyebrow eyebrow-red mb-8 reveal">04 — Consultation</p>
                <h2 className="display text-[clamp(3.5rem,11vw,10rem)] reveal">
                    Stop <span className="text-text-primary/40">guessing.</span><br />
                    Start <span className="text-accent-red">building.</span>
                </h2>
                <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8 reveal">
                    <p className="max-w-md text-text-primary/80 text-lg leading-snug">
                        Your dream build is one consultation away. We'll plan the roadmap, select the parts and find the right people to execute it.
                    </p>
                    <button onClick={() => (window as any).openConsultationModal?.()} className="btn btn-primary !px-10 !py-5">Talk to an expert</button>
                </div>
            </div>
        </div>

        <div className="border-t border-line py-8">
            <p className="container-custom font-mono text-[10px] uppercase tracking-[0.24em] text-text-muted mb-6">Trusted by India's best garages</p>
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <Row /><Row hidden /><Row hidden />
            </div>
        </div>
    </section>
);

export default Consultation;
