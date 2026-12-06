import React from 'react';
import { Link } from 'react-router-dom';

interface Props { image: string; alt?: string; eyebrow: string; title: React.ReactNode; sub?: string; back?: { to: string; label: string }; children?: React.ReactNode }

const PageHero: React.FC<Props> = ({ image, alt = '', eyebrow, title, sub, back = { to: '/', label: 'Home' }, children }) => (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden border-b border-line">
        <img src={image} alt={alt} className="absolute inset-0 w-full h-full object-cover object-[50%_60%] grayscale-[.6]" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/80 via-bg-primary/30 to-bg-primary" />
        <div className="container-custom relative w-full pt-36 pb-12 md:pb-16">
            <Link to={back.to} className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary hover:text-accent-red transition-colors">← {back.label}</Link>
            <p className="eyebrow eyebrow-red mt-10 mb-6">{eyebrow}</p>
            <h1 className="display text-[clamp(3.25rem,11vw,10rem)]">{title}</h1>
            {sub && <p className="mt-8 max-w-2xl text-lg md:text-xl text-text-primary/75 leading-snug">{sub}</p>}
            {children}
        </div>
    </section>
);

export default PageHero;
