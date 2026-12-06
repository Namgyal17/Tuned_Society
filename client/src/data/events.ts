import heroBg from '../assets/hero-bg.jpg';
import garageBg from '../assets/garage-bg.jpg';
import engineBay from '../assets/engine-bay.jpg';
import tuning from '../assets/services/tuning.jpg';
import wheels from '../assets/services/wheels.jpg';
import exhaust from '../assets/services/exhaust.jpg';
import aesthetics from '../assets/services/aesthetics.jpg';

// PRD §3: all eligible categories, not just automotive.
export const CATEGORIES = [
    'Automotive', 'Music', 'Entertainment', 'Education', 'Business',
    'Sports', 'Lifestyle', 'Food', 'Technology',
] as const;
export type Category = typeof CATEGORIES[number];

export interface TicketType {
    id: string;
    name: string;
    description: string;
    price: number; // INR, 0 = free
    total: number;
    sold: number;
    maxPerOrder: number;
}

export interface TSEvent {
    slug: string;
    title: string;
    category: Category;
    tagline: string;
    description: string;
    image: string;
    format: 'In-person' | 'Online';
    city: string;
    venue: string;
    address: string;
    start: string; // ISO
    end: string;   // ISO
    organizer: { name: string; verified: boolean };
    schedule: { time: string; label: string }[];
    tickets: TicketType[];
    terms: string[];
    refundPolicy: string;
    featured?: boolean;
}

// NOTE: sample data until the Events backend (PRD §8) exists.
export const EVENTS: TSEvent[] = [
    {
        slug: 'midnight-meet-mumbai',
        title: 'Midnight Meet: Mumbai Edition',
        category: 'Automotive',
        tagline: 'Hundreds of builds. One parking deck. Zero speed limits on conversation.',
        description: 'The biggest night-time car meet of the season. Bring your build or come to admire others. Expect stance, JDM, Euro and supercar lineups, live DJ, food trucks and a community-voted Best in Show.',
        image: heroBg, format: 'In-person', city: 'Mumbai', venue: 'Bandra Kurla Complex Grounds', address: 'BKC, Bandra East, Mumbai 400051',
        start: '2027-01-17T19:00:00+05:30', end: '2027-01-18T01:00:00+05:30',
        organizer: { name: 'Tuned Society', verified: true },
        schedule: [{ time: '7:00 PM', label: 'Gates open & roll-in' }, { time: '9:00 PM', label: 'Live DJ set' }, { time: '11:00 PM', label: 'Best in Show voting' }, { time: '12:30 AM', label: 'Awards & roll-out' }],
        tickets: [
            { id: 'spectator', name: 'Spectator', description: 'General entry', price: 499, total: 800, sold: 540, maxPerOrder: 6 },
            { id: 'display', name: 'Display Car', description: 'Entry for 1 car + 1 driver, reserved spot', price: 1499, total: 120, sold: 104, maxPerOrder: 2 },
            { id: 'vip', name: 'VIP Paddock', description: 'Paddock access, lounge and meals', price: 2999, total: 40, sold: 31, maxPerOrder: 4 },
        ],
        terms: ['Entry is by valid QR ticket only.', 'Display cars must be road-legal and insured.', 'No burnouts or revving inside the venue.'],
        refundPolicy: 'Full refund up to 7 days before the event. 50% refund up to 48 hours before. No refunds after.',
        featured: true,
    },
    {
        slug: 'ecu-tuning-masterclass',
        title: 'ECU Tuning Masterclass',
        category: 'Education',
        tagline: 'From map basics to dyno-proven results, in one day.',
        description: 'A hands-on workshop covering fuel and ignition mapping, boost control, safe AFR targets and datalogging. Includes dyno floor time and a certificate of attendance.',
        image: tuning, format: 'In-person', city: 'Pune', venue: 'DynoWorks Lab', address: 'Chakan Industrial Area, Pune 410501',
        start: '2027-01-24T10:00:00+05:30', end: '2027-01-24T17:00:00+05:30',
        organizer: { name: 'DynoWorks Pune', verified: true },
        schedule: [{ time: '10:00 AM', label: 'Fundamentals of mapping' }, { time: '1:00 PM', label: 'Lunch' }, { time: '2:00 PM', label: 'Live dyno session' }, { time: '4:30 PM', label: 'Q&A and certificates' }],
        tickets: [{ id: 'seat', name: 'Workshop Seat', description: 'Full-day access, lunch and certificate', price: 3499, total: 40, sold: 36, maxPerOrder: 2 }],
        terms: ['Bring a laptop for the datalogging session.', 'Seats are non-transferable.'],
        refundPolicy: 'Full refund up to 5 days before the event.',
        featured: true,
    },
    {
        slug: 'sunburn-rooftop-sessions',
        title: 'Rooftop Sessions: Indie Night',
        category: 'Music',
        tagline: 'Four indie acts. One skyline.',
        description: 'An intimate rooftop evening with four rising indie bands, craft beverages and a sunset-to-midnight line-up.',
        image: garageBg, format: 'In-person', city: 'Bengaluru', venue: 'Skyline Terrace', address: 'Indiranagar, Bengaluru 560038',
        start: '2027-02-06T17:30:00+05:30', end: '2027-02-06T23:30:00+05:30',
        organizer: { name: 'Hum Collective', verified: true },
        schedule: [{ time: '5:30 PM', label: 'Doors' }, { time: '6:30 PM', label: 'Opening act' }, { time: '8:00 PM', label: 'Headliner' }],
        tickets: [
            { id: 'ga', name: 'General', description: 'Standing entry', price: 899, total: 300, sold: 120, maxPerOrder: 6 },
            { id: 'front', name: 'Front Row', description: 'Front-row standing zone', price: 1699, total: 60, sold: 22, maxPerOrder: 4 },
        ],
        terms: ['18+ event. Valid ID required.', 'No outside food or beverages.'],
        refundPolicy: 'Refunds only if the event is cancelled by the organizer.',
    },
    {
        slug: 'track-day-buddh',
        title: 'Open Track Day: Buddh Circuit',
        category: 'Sports',
        tagline: 'Your car. A real circuit. Timed sessions.',
        description: 'Run your own car in coached, timed sessions on a full-length circuit. Safety briefing, marshals and an on-site medical team included.',
        image: engineBay, format: 'In-person', city: 'Delhi NCR', venue: 'Buddh International Circuit', address: 'Greater Noida, UP 201310',
        start: '2027-02-21T07:00:00+05:30', end: '2027-02-21T17:00:00+05:30',
        organizer: { name: 'Apex Motorsport India', verified: true },
        schedule: [{ time: '7:00 AM', label: 'Scrutineering & briefing' }, { time: '9:00 AM', label: 'Session 1 (Novice)' }, { time: '1:00 PM', label: 'Session 3 (Advanced)' }],
        tickets: [
            { id: 'driver', name: 'Driver Entry', description: '3 sessions, 1 car + driver', price: 8999, total: 60, sold: 60, maxPerOrder: 1 },
            { id: 'pit', name: 'Pit Crew / Spectator', description: 'Pit-wall access', price: 999, total: 150, sold: 48, maxPerOrder: 4 },
        ],
        terms: ['Helmet (Snell SA2015+) mandatory.', 'Car must pass scrutineering.'],
        refundPolicy: 'Full refund up to 10 days before. Weather cancellations are rescheduled.',
    },
    {
        slug: 'ev-future-summit',
        title: 'EV & Future Mobility Summit',
        category: 'Technology',
        tagline: 'Where electric, autonomous and aftermarket meet.',
        description: 'Talks and demos from EV builders, charging startups and conversion specialists, plus a showcase hall.',
        image: exhaust, format: 'In-person', city: 'Hyderabad', venue: 'HITEX Exhibition Centre', address: 'Madhapur, Hyderabad 500081',
        start: '2027-03-05T09:30:00+05:30', end: '2027-03-06T18:00:00+05:30',
        organizer: { name: 'FutureDrive Events', verified: true },
        schedule: [{ time: 'Day 1', label: 'Keynotes & showcase' }, { time: 'Day 2', label: 'Workshops & networking' }],
        tickets: [
            { id: 'day', name: 'Day Pass', description: 'Single-day entry', price: 799, total: 500, sold: 130, maxPerOrder: 6 },
            { id: 'full', name: 'Summit Pass', description: 'Both days + networking dinner', price: 1999, total: 200, sold: 64, maxPerOrder: 4 },
        ],
        terms: ['Passes are non-transferable once checked in.'],
        refundPolicy: 'Full refund up to 7 days before.',
    },
    {
        slug: 'street-food-and-wheels',
        title: 'Street Food & Wheels Festival',
        category: 'Food',
        tagline: 'Classic cars, 40 food stalls, one big lawn.',
        description: 'A family-friendly weekend of regional street food, a classic-car display and live acoustic music.',
        image: aesthetics, format: 'In-person', city: 'Mumbai', venue: 'Mahalaxmi Racecourse Lawns', address: 'Mahalaxmi, Mumbai 400034',
        start: '2027-02-13T12:00:00+05:30', end: '2027-02-14T22:00:00+05:30',
        organizer: { name: 'Fork & Fender', verified: false },
        schedule: [{ time: '12:00 PM', label: 'Gates open' }, { time: '4:00 PM', label: 'Classic car parade' }],
        tickets: [{ id: 'free', name: 'Free Entry (RSVP)', description: 'Entry only; food is pay-as-you-go', price: 0, total: 2000, sold: 760, maxPerOrder: 8 }],
        terms: ['Pets on leash welcome.'],
        refundPolicy: 'Free event: no payment taken.',
    },
    {
        slug: 'wheel-fitment-webinar',
        title: 'Wheel Fitment 101 (Live Online)',
        category: 'Automotive',
        tagline: 'Offsets, widths and stance without the guesswork.',
        description: 'A live online session on getting wheel and tyre fitment right, with Q&A. Joining link is sent by email after registration.',
        image: wheels, format: 'Online', city: 'Online', venue: 'Zoom (link emailed)', address: 'Online',
        start: '2027-01-11T20:00:00+05:30', end: '2027-01-11T21:30:00+05:30',
        organizer: { name: 'Tuned Society', verified: true },
        schedule: [{ time: '8:00 PM', label: 'Session' }, { time: '9:00 PM', label: 'Live Q&A' }],
        tickets: [{ id: 'free', name: 'Free Registration', description: 'Joining link by email', price: 0, total: 500, sold: 210, maxPerOrder: 1 }],
        terms: ['Recording may be shared with registered attendees.'],
        refundPolicy: 'Free event: no payment taken.',
    },
    {
        slug: 'founders-garage-meetup',
        title: "Founders' Garage Meetup",
        category: 'Business',
        tagline: 'Networking for people building in the auto and mobility space.',
        description: 'Casual evening networking for founders, shop owners and investors in the automotive ecosystem.',
        image: garageBg, format: 'In-person', city: 'Bengaluru', venue: 'The Garage Cowork', address: 'Koramangala, Bengaluru 560034',
        start: '2027-01-29T18:30:00+05:30', end: '2027-01-29T21:30:00+05:30',
        organizer: { name: 'Mobility Circle', verified: true },
        schedule: [{ time: '6:30 PM', label: 'Networking' }, { time: '7:30 PM', label: 'Lightning talks' }],
        tickets: [{ id: 'std', name: 'Standard', description: 'Entry + 1 drink', price: 299, total: 120, sold: 41, maxPerOrder: 3 }],
        terms: ['Registrations are personal and non-transferable.'],
        refundPolicy: 'Full refund up to 3 days before.',
    },
];

export const getEvent = (slug?: string) => EVENTS.find(e => e.slug === slug);
export const minPrice = (e: TSEvent) => Math.min(...e.tickets.map(t => t.price));
export const remaining = (t: TicketType) => Math.max(0, t.total - t.sold);
export const isSoldOut = (e: TSEvent) => e.tickets.every(t => remaining(t) === 0);
export const formatPrice = (n: number) => (n === 0 ? 'Free' : `₹${n.toLocaleString('en-IN')}`);
export const formatDate = (iso: string, opts?: Intl.DateTimeFormatOptions) =>
    new Date(iso).toLocaleDateString('en-IN', opts ?? { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
export const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });

// ---- Bookings (client-side demo store until backend + Razorpay exist) ----
export interface StoredTicket { id: string; token: string; ticketType: string; holder: string }
export interface StoredBooking {
    ref: string; eventSlug: string; name: string; email: string; phone: string;
    total: number; status: 'confirmed'; createdAt: string; tickets: StoredTicket[];
}
const KEY = 'ts_event_bookings';
export const loadBookings = (): StoredBooking[] => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};
export const saveBooking = (b: StoredBooking) => localStorage.setItem(KEY, JSON.stringify([b, ...loadBookings()]));

const rand = (n: number) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('');
export const newRef = () => `TS-${rand(3).toUpperCase()}`;
export const newToken = () => rand(16); // opaque, no personal data (PRD §6.7)
