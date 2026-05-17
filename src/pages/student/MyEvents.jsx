import { useState, useEffect } from 'react';
import { useRegistration } from '../../context/RegistrationContext';
import { useEvents } from '../../context/EventContext';
import QRCodeCard from '../../components/events/QRCodeCard';

export default function MyEvents() {
    const { registrations } = useRegistration();
    const { events } = useEvents();
    const [myEvents, setMyEvents] = useState([]);

    useEffect(() => {
        const enriched = registrations.map(reg => {
            const eventDetails = events.find(e => e.id === reg.eventId) || {};
            return {
                ...reg,
                title: reg.eventTitle,
                date: eventDetails.date || reg.date,
                venue: eventDetails.venue || eventDetails.location || "TBD",
                category: eventDetails.category || "General",
                emoji: eventDetails.emoji || (eventDetails.category === "Technical" ? "💻" : "🎭")
            };
        });
        setMyEvents(enriched);
    }, [registrations, events]);

    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">My Events</h1>
            <p className="text-gray-400 mb-6">{myEvents.length} Registered {myEvents.length === 1 ? 'Event' : 'Events'}</p>

            <div className="space-y-6">
                {myEvents.map(event => (
                    <div key={event.id} className="bg-[#16161f] border border-white/10 rounded-3xl p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="w-40 h-32 bg-gradient-to-br from-violet-800 to-indigo-800 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0">
                                {event.emoji}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-semibold">{event.title}</h3>
                                <p className="text-gray-400">{event.date} • {event.venue}</p>
                                <p className="mt-4 text-sm">Registration ID: <span className="font-mono text-violet-400">{event.registrationId}</span></p>
                            </div>
                            <div>
                                <QRCodeCard registrationId={event.registrationId} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}