import { Link } from 'react-router-dom';
import { Calendar, Users } from 'lucide-react';
import { useRegistration } from '../../context/RegistrationContext';

export default function EventCard({ event }) {
    const { registrations } = useRegistration();
    const totalReg = (event.registered || 0) + registrations.filter(r => r.eventId === event.id).length;

    return (
        <div className="bg-[#16161f] border border-white/10 rounded-3xl overflow-hidden hover:border-violet-500 transition group">
            <div className="h-48 relative overflow-hidden">
                {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-violet-900 to-indigo-900 flex items-center justify-center text-6xl">
                        {event.emoji || '🎉'}
                    </div>
                )}
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <span className="text-xs px-3 py-1 bg-white/10 rounded-full">{event.club}</span>
                    <span className={`text-xs px-3 py-1 rounded-full ${event.status === 'Upcoming' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {event.status}
                    </span>
                </div>

                <h3 className="text-xl font-semibold mb-2 line-clamp-2">{event.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{event.date} • {event.venue}</p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Users size={16} /> {totalReg}/{event.totalSeats || event.capacity || 100}
                    </div>
                    <Link
                        to={`/student/events/${event.id}`}
                        className="text-violet-400 hover:text-violet-500 font-medium"
                    >
                        View Details →
                    </Link>
                </div>
            </div>
        </div>
    );
}