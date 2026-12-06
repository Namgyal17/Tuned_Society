import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';

const Footer: React.FC = () => {
    const col = 'font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary hover:text-accent-red transition-colors';
    return (
        <footer className="bg-bg-primary overflow-hidden">
            <div className="container-custom pt-16 pb-10">
                <div className="grid md:grid-cols-12 gap-10">
                    <div className="md:col-span-5">
                        <img src={logo} alt="Tuned Society" className="w-12 h-12 rounded-full object-cover mb-5" />
                        <p className="max-w-xs text-text-secondary text-sm leading-relaxed">Built for enthusiasts. Driven by passion. India's automotive consulting platform.</p>
                    </div>
                    <div className="md:col-span-3">
                        <p className="eyebrow mb-5">Explore</p>
                        <ul className="space-y-3">
                            {['About', 'Services', 'Consultation'].map(l => <li key={l}><a href={`/#${l.toLowerCase()}`} className={col}>{l}</a></li>)}
                            <li><Link to="/events" className={col}>Events</Link></li>
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <p className="eyebrow mb-5">Follow</p>
                        <ul className="space-y-3">
                            <li><a href="https://instagram.com/tuned_society_" target="_blank" rel="noreferrer" className={col}>Instagram</a></li>
                            <li><a href="https://www.facebook.com/profile.php?id=61587235528134" target="_blank" rel="noreferrer" className={col}>Facebook</a></li>
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <p className="eyebrow mb-5">Legal</p>
                        <ul className="space-y-3"><li><Link to="/privacy-policy" className={col}>Privacy</Link></li></ul>
                    </div>
                </div>
            </div>
            <div className="display text-[clamp(3.5rem,17.5vw,17rem)] text-center leading-[.8] -mb-[0.06em] text-text-primary/[0.07] select-none whitespace-nowrap" aria-hidden>
                TUNED SOCIETY
            </div>
            <div className="border-t border-line">
                <div className="container-custom py-5 flex flex-wrap justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    <span>© {new Date().getFullYear()} Tuned Society. All rights reserved.</span>
                    <span>Est. 2025 · India</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
