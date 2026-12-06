import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.jpg';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => { setOpen(false); }, [location.pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    // Sections live on the landing page; from other routes go home first.
    const goTo = (id: string) => {
        setOpen(false);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const linkCls = 'font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary hover:text-text-primary transition-colors';

    return (
        <>
            <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-bg-primary/90 backdrop-blur-md border-b border-line' : 'border-b border-transparent'}`}>
                <div className="container-custom h-16 md:h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3" aria-label="Tuned Society home">
                        <img src={logo} alt="" className="w-9 h-9 object-cover rounded-full" />
                        <span className="font-heading font-extrabold uppercase text-lg leading-none tracking-tight" style={{ fontStretch: '80%' }}>
                            Tuned Society
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
                        <button onClick={() => goTo('about')} className={linkCls}><span className="text-accent-red mr-2">01</span>About</button>
                        <button onClick={() => goTo('services')} className={linkCls}><span className="text-accent-red mr-2">02</span>Services</button>
                        <NavLink to="/events" className={({ isActive }) => `${linkCls} ${isActive ? '!text-text-primary' : ''}`}><span className="text-accent-red mr-2">03</span>Events</NavLink>
                        <button onClick={() => goTo('consultation')} className={linkCls}><span className="text-accent-red mr-2">04</span>Consultation</button>
                        <NavLink to="/privacy-policy" className={linkCls}>Privacy</NavLink>
                        <button onClick={() => (window as any).openConsultationModal?.()} className="btn btn-primary !py-2.5 !px-5">Start Build</button>
                    </nav>

                    <button
                        className="md:hidden font-mono text-[11px] uppercase tracking-[0.18em]"
                        onClick={() => setOpen(o => !o)}
                        aria-expanded={open}
                        aria-label="Toggle menu"
                    >
                        {open ? 'Close ✕' : 'Menu ☰'}
                    </button>
                </div>
            </header>

            {/* Mobile overlay */}
            <div className={`md:hidden fixed inset-0 z-40 bg-bg-primary pt-24 px-5 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <ul className="divide-y divide-[color:var(--color-line,rgba(243,239,230,.12))] border-y border-line">
                    <li><button onClick={() => goTo('about')} className="w-full flex items-baseline gap-4 py-5 text-left"><span className="font-mono text-xs text-accent-red">01</span><span className="display text-5xl">About</span></button></li>
                    <li><button onClick={() => goTo('services')} className="w-full flex items-baseline gap-4 py-5 text-left"><span className="font-mono text-xs text-accent-red">02</span><span className="display text-5xl">Services</span></button></li>
                    <li><Link to="/events" className="flex items-baseline gap-4 py-5"><span className="font-mono text-xs text-accent-red">03</span><span className="display text-5xl">Events</span></Link></li>
                    <li><button onClick={() => goTo('consultation')} className="w-full flex items-baseline gap-4 py-5 text-left"><span className="font-mono text-xs text-accent-red">04</span><span className="display text-5xl">Consultation</span></button></li>
                    <li><Link to="/privacy-policy" className="flex items-baseline gap-4 py-5"><span className="font-mono text-xs text-accent-red">05</span><span className="display text-5xl">Privacy</span></Link></li>
                </ul>
                <button onClick={() => { setOpen(false); (window as any).openConsultationModal?.(); }} className="btn btn-primary w-full mt-8">Start Build</button>
            </div>
        </>
    );
};

export default Navbar;
