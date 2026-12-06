import React from 'react';
import { Link } from 'react-router-dom';
import EventCard from './EventCard';
import { EVENTS } from '../data/events';

const EventsShowcase: React.FC = () => {
    const upcoming = [...EVENTS].sort((a, b) => +new Date(a.start) - +new Date(b.start)).slice(0, 4);
    return (
        <section id="events" className="py-24 md:py-36 border-b border-line bg-bg-secondary">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 reveal">
                    <div>
                        <p className="eyebrow eyebrow-red mb-8">03 — Tuned Society Events</p>
                        <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Discover.<br />Register. <span className="text-accent-red">Experience.</span></h2>
                    </div>
                    <div className="md:max-w-xs">
                        <p className="text-text-secondary mb-6">Car meets, track days, workshops and more. Book free or paid tickets and walk in with a QR pass.</p>
                        <Link to="/events" className="btn btn-primary">Browse all events</Link>
                    </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {upcoming.map((e, i) => <div key={e.slug} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}><EventCard event={e} index={i} /></div>)}
                </div>
            </div>
        </section>
    );
};

export default EventsShowcase;
