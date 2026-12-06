import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero-bg.jpg';
import PageHero from '../components/PageHero';
import EventCard, { DateBlock } from '../components/EventCard';
import { EVENTS, CATEGORIES, formatPrice, minPrice } from '../data/events';

const field = 'bg-bg-card border border-line px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-red w-full';

const Events: React.FC = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [q, setQ] = useState('');
    const [city, setCity] = useState('All');
    const [cat, setCat] = useState('All');
    const [pay, setPay] = useState<'all' | 'free' | 'paid'>('all');
    const [maxPrice, setMaxPrice] = useState(10000);

    const cities = useMemo(() => ['All', ...Array.from(new Set(EVENTS.map(e => e.city)))], []);
    const sorted = useMemo(() => [...EVENTS].sort((a, b) => +new Date(a.start) - +new Date(b.start)), []);

    const results = sorted.filter(e => {
        const p = minPrice(e);
        const text = `${e.title} ${e.tagline} ${e.venue} ${e.organizer.name}`.toLowerCase();
        return (!q || text.includes(q.toLowerCase()))
            && (city === 'All' || e.city === city)
            && (cat === 'All' || e.category === cat)
            && (pay === 'all' || (pay === 'free' ? p === 0 : p > 0))
            && p <= maxPrice;
    });
    const filtering = !!q || cat !== 'All' || city !== 'All' || pay !== 'all' || maxPrice < 10000;
    const featured = sorted.filter(e => e.featured);

    return (
        <div className="bg-bg-primary">
            <PageHero image={heroBg} eyebrow="Tuned Society Events" title={<>Discover.<br />Register.<br /><span className="text-accent-red">Experience.</span></>} sub="Car meets, track days, workshops, concerts and more — book a ticket and walk in with a QR pass." back={{ to: '/', label: 'Home' }} />

            <section className="py-16 md:py-24">
                <div className="container-custom">
                    {/* Filters */}
                    <div className="border border-line p-5 md:p-6 mb-16">
                        <div className="grid md:grid-cols-4 gap-3">
                            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search events, venues, organizers" aria-label="Search events" className={`${field} md:col-span-2`} />
                            <select value={city} onChange={e => setCity(e.target.value)} aria-label="City" className={field}>
                                {cities.map(c => <option key={c} value={c}>{c === 'All' ? 'All cities' : c}</option>)}
                            </select>
                            <select value={pay} onChange={e => setPay(e.target.value as typeof pay)} aria-label="Free or paid" className={field}>
                                <option value="all">Free + Paid</option><option value="free">Free only</option><option value="paid">Paid only</option>
                            </select>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-5">
                            {['All', ...CATEGORIES].map(c => (
                                <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
                                    className={`font-mono text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 border transition-colors ${cat === c ? 'bg-text-primary border-text-primary text-bg-primary' : 'border-line text-text-secondary hover:border-text-primary'}`}>
                                    {c}
                                </button>
                            ))}
                        </div>
                        <label className="flex items-center gap-4 mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                            Max price <span className="text-text-primary w-16">{maxPrice >= 10000 ? 'Any' : formatPrice(maxPrice)}</span>
                            <input type="range" min={0} max={10000} step={500} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} className="accent-[#ff4020] flex-grow max-w-xs" />
                        </label>
                    </div>

                    {!filtering && featured.length > 0 && (
                        <div className="mb-20">
                            <p className="eyebrow eyebrow-red mb-8">Featured</p>
                            <div className="border-t border-line">
                                {featured.map(e => (
                                    <Link key={e.slug} to={`/events/${e.slug}`} className="group grid md:grid-cols-[8rem_1fr_16rem] gap-6 items-center py-6 border-b border-line">
                                        <DateBlock iso={e.start} />
                                        <div>
                                            <p className="eyebrow mb-3">{e.category} · {e.city}</p>
                                            <h3 className="display text-4xl md:text-6xl group-hover:text-accent-red group-hover:translate-x-2 transition-all duration-300">{e.title}</h3>
                                        </div>
                                        <div className="plate hidden md:block aspect-[16/10] overflow-hidden border border-line"><img src={e.image} alt="" className="w-full h-full object-cover" loading="lazy" /></div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex items-baseline gap-4 mb-10">
                        <h2 className="display text-5xl md:text-7xl">{filtering ? 'Results' : 'All events'}</h2>
                        <span className="font-mono text-xs text-text-muted">({results.length})</span>
                    </div>
                    {results.length === 0 ? (
                        <p className="text-text-secondary py-16 border-y border-line text-center">No events match your filters.</p>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
                            {results.map((e, i) => <EventCard key={e.slug} event={e} index={i} />)}
                        </div>
                    )}
                </div>
            </section>

            <section className="py-24 md:py-32 border-t border-line bg-bg-secondary">
                <div className="container-custom grid md:grid-cols-[1fr_auto] gap-10 items-end">
                    <div>
                        <p className="eyebrow eyebrow-red mb-8">For organizers</p>
                        <h2 className="display text-[clamp(3rem,8vw,7rem)]">Hosting an<br />event?</h2>
                        <p className="mt-6 text-text-secondary max-w-xl">Verified organizers can publish events, sell tickets through Razorpay and check in attendees with QR scanning. Organizer onboarding opens soon.</p>
                    </div>
                    <button onClick={() => (window as any).openWaitlistModal?.()} className="btn btn-primary !px-10 !py-5">Join organizer waitlist</button>
                </div>
            </section>
        </div>
    );
};

export default Events;
