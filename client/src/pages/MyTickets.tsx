import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRPlaceholder from '../components/QRCode';
import { loadBookings, getEvent, formatDate, formatTime, formatPrice } from '../data/events';

const MyTickets: React.FC = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const [bookings] = useState(loadBookings);

    return (
        <div className="pt-32 pb-20 min-h-screen bg-bg-primary text-text-primary">
            <div className="container-custom max-w-4xl">
                <Link to="/events" className="inline-block mb-6 text-accent-red hover:text-text-primary transition-colors uppercase tracking-widest text-sm font-bold">← All Events</Link>
                <h1 className="text-4xl md:text-6xl font-heading display text-text-primary mb-10 leading-tight">MY <span className="text-accent-red">TICKETS</span></h1>
                {bookings.length === 0 ? (
                    <div className="bg-bg-tertiary border border-white/5 rounded-xl p-12 text-center">
                        <p className="text-text-secondary mb-6">No tickets yet. Find an event and book your spot.</p>
                        <Link to="/events" className="btn btn-primary inline-block">Browse Events</Link>
                    </div>
                ) : bookings.map(b => {
                    const ev = getEvent(b.eventSlug);
                    return (
                        <div key={b.ref} className="bg-bg-card border border-white/5 rounded-xl p-6 mb-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-accent-red"></div>
                            <div className="flex flex-wrap justify-between gap-2 mb-6">
                                <div>
                                    <h2 className="text-2xl font-heading display text-text-primary">{ev?.title ?? 'Event'}</h2>
                                    {ev && <p className="text-text-secondary text-sm">{formatDate(ev.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })} · {formatTime(ev.start)} · {ev.venue}</p>}
                                </div>
                                <div className="text-right text-sm">
                                    <p className="text-text-primary font-semibold">{b.ref}</p>
                                    <p className="text-text-muted">{formatPrice(b.total)} · <span className="text-accent-yellow uppercase text-xs">{b.status}</span></p>
                                </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {b.tickets.map(t => (
                                    <div key={t.id} className="flex items-center gap-4 bg-bg-tertiary border border-white/5 rounded-lg p-4">
                                        <QRPlaceholder value={t.token} size={100} />
                                        <div>
                                            <p className="text-text-primary font-semibold">{t.ticketType}</p>
                                            <p className="text-text-muted text-xs">{t.holder}</p>
                                            <p className="text-text-muted text-xs">{t.id}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
                <p className="text-text-muted text-xs">Demo tickets are stored in this browser only. Real tickets will carry signed QR codes validated by the scanner backend.</p>
            </div>
        </div>
    );
};

export default MyTickets;
