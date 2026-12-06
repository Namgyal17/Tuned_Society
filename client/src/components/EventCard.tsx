import React from 'react';
import { Link } from 'react-router-dom';
import { type TSEvent, formatPrice, minPrice, isSoldOut } from '../data/events';

export const DateBlock: React.FC<{ iso: string }> = ({ iso }) => {
    const d = new Date(iso);
    const day = d.toLocaleDateString('en-IN', { day: '2-digit', timeZone: 'Asia/Kolkata' });
    const mon = d.toLocaleDateString('en-IN', { month: 'short', timeZone: 'Asia/Kolkata' });
    return (
        <div className="bg-bg-primary border border-line text-center px-3 py-2 leading-none">
            <div className="display text-3xl">{day}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-red mt-1">{mon}</div>
        </div>
    );
};

const EventCard: React.FC<{ event: TSEvent; index?: number }> = ({ event, index }) => {
    const soldOut = isSoldOut(event);
    const price = minPrice(event);
    return (
        <Link to={`/events/${event.slug}`} className="group block">
            <div className="plate relative aspect-[4/3] overflow-hidden border border-line">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute top-3 left-3"><DateBlock iso={event.start} /></div>
                {index !== undefined && <span className="absolute top-3 right-3 font-mono text-[10px] tracking-[0.2em] bg-bg-primary/80 px-2 py-1">№ {String(index + 1).padStart(2, '0')}</span>}
                {soldOut && <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] bg-accent-red text-bg-primary px-2 py-1">Sold out</span>}
            </div>
            <div className="pt-4">
                <p className="eyebrow mb-3">{event.category} · {event.city}</p>
                <h3 className="display text-3xl md:text-4xl group-hover:text-accent-red transition-colors">{event.title}</h3>
                <div className="mt-4 pt-3 border-t border-line flex justify-between items-center font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-text-muted">{event.format}</span>
                    <span>{price === 0 ? 'Free' : `From ${formatPrice(price)}`}</span>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;
