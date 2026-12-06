import React from 'react';

const brands = ['HKS', 'Brembo', 'Sparco', 'Recaro', 'Greddy', 'Tein', 'KW', 'Bilstein', 'Momo', 'Bride', 'HRE', 'BBS', 'Volk', 'Advan', 'Work', 'Enkei', 'Rays', 'SSR', 'Vossen'];

const Strip: React.FC<{ reverse?: boolean; hidden?: boolean }> = ({ reverse, hidden }) => (
    <div className="flex shrink-0 animate-scroll" style={{ animationDuration: '70s', animationDirection: reverse ? 'reverse' : 'normal' }} aria-hidden={hidden}>
        {brands.map(b => (
            <span key={b} className="display text-7xl md:text-9xl px-6 md:px-10 text-transparent select-none" style={{ WebkitTextStroke: '1px rgba(243,239,230,.22)' }}>{b}</span>
        ))}
    </div>
);

const icon = 'w-11 h-11 border border-line flex items-center justify-center text-text-secondary hover:text-bg-primary hover:bg-text-primary transition-colors';

const JoinTheCult: React.FC = () => (
    <section className="relative overflow-hidden py-24 md:py-36 border-b border-line">
        <div className="absolute inset-0 flex flex-col justify-center gap-4 pointer-events-none" aria-hidden>
            <div className="flex overflow-hidden"><Strip /><Strip hidden /></div>
            <div className="flex overflow-hidden"><Strip reverse /><Strip reverse hidden /></div>
        </div>
        <div className="absolute inset-0 bg-bg-primary/80 pointer-events-none" />

        <div className="container-custom relative text-center">
            <p className="eyebrow eyebrow-red mb-8 reveal">The underground · The elite · The tuned</p>
            <h2 className="display text-[clamp(4rem,14vw,13rem)] reveal">Join the<br /><span className="text-accent-red">cult</span></h2>
            <div className="mt-12 flex justify-center items-center gap-3 reveal">
                <a href="https://instagram.com/tuned_society_" target="_blank" rel="noreferrer" className="btn btn-primary">Follow us</a>
                <a href="https://instagram.com/tuned_society_" target="_blank" rel="noreferrer" aria-label="Instagram" className={icon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61587235528134" target="_blank" rel="noreferrer" aria-label="Facebook" className={icon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
            </div>
        </div>
    </section>
);

export default JoinTheCult;
