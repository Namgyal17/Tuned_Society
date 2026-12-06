import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import QRPlaceholder from '../components/QRCode';
import {
    getEvent, formatDate, formatTime, formatPrice, remaining, isSoldOut,
    saveBooking, newRef, newToken, type StoredBooking,
} from '../data/events';

const inputCls = 'w-full bg-bg-primary border border-white/10 rounded px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent-red';

const EventDetail: React.FC = () => {
    const { slug } = useParams();
    const event = getEvent(slug);
    const [qty, setQty] = useState<Record<string, number>>({});
    const [step, setStep] = useState<'select' | 'details' | 'done'>('select');
    const [form, setForm] = useState({ name: '', email: '', phone: '', terms: false });
    const [booking, setBooking] = useState<StoredBooking | null>(null);
    const [error, setError] = useState('');

    useEffect(() => { window.scrollTo(0, 0); setQty({}); setStep('select'); }, [slug]);

    if (!event) {
        return (
            <div className="pt-40 min-h-screen text-center container-custom">
                <h1 className="text-4xl font-heading font-black uppercase text-text-primary mb-4">Event not found</h1>
                <Link to="/events" className="text-accent-red hover:text-text-primary uppercase tracking-widest text-sm font-bold">← All events</Link>
            </div>
        );
    }

    const lines = event.tickets.filter(t => (qty[t.id] || 0) > 0);
    const count = lines.reduce((n, t) => n + qty[t.id], 0);
    const total = lines.reduce((s, t) => s + t.price * qty[t.id], 0);
    const setQ = (id: string, v: number, max: number) => setQty(q => ({ ...q, [id]: Math.max(0, Math.min(max, v)) }));

    const confirm = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) {
            setError('Enter a valid name, email and 10-digit mobile number.'); return;
        }
        if (!form.terms) { setError('Please accept the event terms.'); return; }
        // Demo flow: a real paid booking must be confirmed server-side after
        // Razorpay signature/webhook verification (PRD §6.5, §6.6).
        const b: StoredBooking = {
            ref: newRef(), eventSlug: event.slug, name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(),
            total, status: 'confirmed', createdAt: new Date().toISOString(),
            tickets: lines.flatMap(t => Array.from({ length: qty[t.id] }, () => ({ id: newRef(), token: newToken(), ticketType: t.name, holder: form.name.trim() }))),
        };
        saveBooking(b);
        setBooking(b); setStep('done'); setError('');
    };

    const soldOut = isSoldOut(event);

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary">
            <PageHero image={event.image} alt={event.title} eyebrow={`${event.category} · ${event.format}`} title={event.title} sub={event.tagline} back={{ to: '/events', label: 'All events' }} />

            <section className="py-12">
                <div className="container-custom grid lg:grid-cols-3 gap-10">
                    {/* Left: info */}
                    <div className="lg:col-span-2 space-y-10">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="bg-bg-tertiary border border-white/5 rounded-xl p-6">
                                <p className="text-xs uppercase tracking-widest text-text-muted mb-2">When</p>
                                <p className="text-text-primary font-semibold">{formatDate(event.start, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })}</p>
                                <p className="text-text-secondary text-sm">{formatTime(event.start)} – {formatTime(event.end)} IST</p>
                            </div>
                            <div className="bg-bg-tertiary border border-white/5 rounded-xl p-6">
                                <p className="text-xs uppercase tracking-widest text-text-muted mb-2">Where</p>
                                <p className="text-text-primary font-semibold">{event.venue}</p>
                                <p className="text-text-secondary text-sm">{event.address}</p>
                                {event.format === 'In-person' && (
                                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue + ' ' + event.address)}`} target="_blank" rel="noreferrer" className="text-accent-red text-xs font-bold uppercase tracking-widest hover:text-text-primary mt-2 inline-block">View on map →</a>
                                )}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 uppercase">About this event</h2>
                            <p className="text-text-secondary leading-relaxed text-lg">{event.description}</p>
                            <p className="text-text-muted text-sm mt-4">Organised by <span className="text-text-primary font-semibold">{event.organizer.name}</span>{event.organizer.verified && <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-accent-red/30 text-accent-red uppercase tracking-wide">Verified organizer</span>}</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-heading font-bold text-text-primary mb-6 uppercase">Schedule</h2>
                            <div className="space-y-3">
                                {event.schedule.map((s, i) => (
                                    <div key={i} className="flex gap-4 bg-bg-card border border-white/5 rounded-xl p-5">
                                        <span className="text-accent-red font-heading font-bold w-24 shrink-0">{s.time}</span>
                                        <span className="text-text-secondary">{s.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-bg-tertiary p-8 rounded-xl border border-white/5">
                                <h3 className="text-xl font-heading font-bold text-text-primary mb-5 uppercase">Event Terms</h3>
                                <ul className="space-y-3">{event.terms.map((t, i) => <li key={i} className="flex gap-3 text-text-secondary text-sm"><span className="text-accent-red font-bold">➤</span>{t}</li>)}</ul>
                            </div>
                            <div className="bg-bg-tertiary p-8 rounded-xl border border-white/5">
                                <h3 className="text-xl font-heading font-bold text-text-primary mb-5 uppercase">Refund Policy</h3>
                                <p className="text-text-secondary text-sm leading-relaxed">{event.refundPolicy}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: booking panel */}
                    <aside className="lg:sticky lg:top-28 self-start bg-bg-card border border-white/5 rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-accent-red"></div>

                        {step === 'select' && (
                            <>
                                <h2 className="text-2xl font-heading display text-text-primary mb-6">Get <span className="text-accent-red">Tickets</span></h2>
                                <div className="space-y-4">
                                    {event.tickets.map(t => {
                                        const left = remaining(t);
                                        const max = Math.min(t.maxPerOrder, left);
                                        return (
                                            <div key={t.id} className="border border-white/5 rounded-lg p-4 bg-bg-tertiary">
                                                <div className="flex justify-between gap-4">
                                                    <div>
                                                        <p className="text-text-primary font-semibold">{t.name}</p>
                                                        <p className="text-text-muted text-xs">{t.description}</p>
                                                        <p className="text-xs mt-1 text-text-secondary">{left === 0 ? <span className="text-accent-red font-bold">Sold out</span> : left <= 20 ? <span className="text-accent-yellow">Only {left} left</span> : `${left} available`}</p>
                                                    </div>
                                                    <p className="font-heading font-bold text-text-primary whitespace-nowrap">{formatPrice(t.price)}</p>
                                                </div>
                                                {left > 0 && (
                                                    <div className="flex items-center gap-3 mt-3">
                                                        <button aria-label={`Fewer ${t.name}`} onClick={() => setQ(t.id, (qty[t.id] || 0) - 1, max)} className="w-8 h-8 rounded-full border border-white/10 text-text-primary hover:border-accent-red">−</button>
                                                        <span className="w-6 text-center text-text-primary font-semibold">{qty[t.id] || 0}</span>
                                                        <button aria-label={`More ${t.name}`} onClick={() => setQ(t.id, (qty[t.id] || 0) + 1, max)} className="w-8 h-8 rounded-full border border-white/10 text-text-primary hover:border-accent-red">+</button>
                                                        <span className="text-xs text-text-muted ml-auto">Max {max}/order</span>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10">
                                    <span className="text-text-secondary text-sm">{count} ticket{count !== 1 && 's'}</span>
                                    <span className="text-2xl font-heading font-bold text-text-primary">{formatPrice(total)}</span>
                                </div>
                                <button disabled={count === 0 || soldOut} onClick={() => setStep('details')} className="btn btn-primary w-full mt-4 disabled:opacity-40 disabled:pointer-events-none">
                                    {soldOut ? 'Sold out' : total === 0 ? 'Register' : 'Continue'}
                                </button>
                            </>
                        )}

                        {step === 'details' && (
                            <form onSubmit={confirm} noValidate>
                                <h2 className="text-2xl font-heading display text-text-primary mb-2">Your <span className="text-accent-red">Details</span></h2>
                                <p className="text-text-muted text-xs mb-5">{count} ticket{count !== 1 && 's'} · {formatPrice(total)}</p>
                                <div className="space-y-3">
                                    <input className={inputCls} placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                                    <input className={inputCls} type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                    <input className={inputCls} type="tel" placeholder="Mobile number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                                    <label className="flex gap-3 text-xs text-text-secondary">
                                        <input type="checkbox" checked={form.terms} onChange={e => setForm({ ...form, terms: e.target.checked })} className="accent-[#dc2626] mt-0.5" />
                                        I accept the event terms and refund policy.
                                    </label>
                                </div>
                                {error && <p className="text-accent-red text-sm mt-3" role="alert">{error}</p>}
                                {total > 0 && <p className="text-text-muted text-xs mt-4">Demo mode: no payment is taken. Razorpay checkout will appear here once payments are live.</p>}
                                <button type="submit" className="btn btn-primary w-full mt-4">{total === 0 ? 'Confirm Registration' : `Pay ${formatPrice(total)} (demo)`}</button>
                                <button type="button" onClick={() => setStep('select')} className="w-full mt-3 text-text-muted hover:text-text-primary text-xs uppercase tracking-widest">← Back</button>
                            </form>
                        )}

                        {step === 'done' && booking && (
                            <div>
                                <h2 className="text-2xl font-heading display text-text-primary mb-1">You're <span className="text-accent-red">In</span></h2>
                                <p className="text-text-secondary text-sm mb-5">Booking <span className="text-text-primary font-semibold">{booking.ref}</span> confirmed.</p>
                                <div className="space-y-4">
                                    {booking.tickets.map(t => (
                                        <div key={t.id} className="flex items-center gap-4 bg-bg-tertiary border border-white/5 rounded-lg p-4">
                                            <QRPlaceholder value={t.token} size={84} />
                                            <div className="min-w-0">
                                                <p className="text-text-primary font-semibold text-sm">{t.ticketType}</p>
                                                <p className="text-text-muted text-xs truncate">{t.holder}</p>
                                                <p className="text-text-muted text-xs">{t.id}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <Link to="/events/my-tickets" className="btn btn-primary w-full mt-5 text-center block">My Tickets</Link>
                            </div>
                        )}
                    </aside>
                </div>
            </section>
        </div>
    );
};

export default EventDetail;
