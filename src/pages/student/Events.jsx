import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, MapPin, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../../context/EventContext';
import { useRegistration } from '../../context/RegistrationContext';

export default function Events() {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('All Events');
    const canvasRef = useRef(null);

    const filters = ['All Events', 'Technical', 'Cultural', 'Sports', 'Workshops', 'Social', 'Academic'];

    const { events } = useEvents();
    const { allRegistrations } = useRegistration();

    const mappedEvents = events.map(event => {
        const newRegistrationsCount = allRegistrations ? allRegistrations.filter(r => r.eventId === event.id).length : 0;
        const registeredCount = (event.registered || 0) + newRegistrationsCount;
        const totalCapacity = event.totalSeats || event.capacity || (registeredCount + (event.spotsLeft || 50));
        return {
            ...event,
            registered: registeredCount,
            spotsLeft: Math.max(0, totalCapacity - registeredCount)
        };
    });

    const filteredEvents = mappedEvents.filter(event => {
        const matchesSearch = event.title?.toLowerCase().includes(searchTerm.toLowerCase()) || false;
        const matchesFilter = activeFilter === 'All Events' || event.category === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen bg-transparent relative overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8">
                <h1 className="text-white text-4xl font-bold mb-2">All Events</h1>
                <p className="text-gray-300 mb-8">Explore and register for events happening on campus</p>

                {/* Search Bar */}
                <div className="relative mb-8">
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search events..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#16161f] border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-violet-500 text-lg text-white placeholder-gray-400"
                    />
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-3 mb-10">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-2xl text-sm font-medium transition-all ${activeFilter === filter
                                    ? 'bg-violet-600 text-white'
                                    : 'bg-[#16161f] hover:bg-white/10 text-gray-300'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Events Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredEvents.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-[#16161f] border border-white/10 rounded-3xl overflow-hidden hover:border-violet-500/50 transition-all group"
                        >
                            <div className="relative">
                                <img src={event.image} alt={event.title} className="w-full h-56 object-cover" />
                                {event.featured && (
                                    <div className="absolute top-4 left-4 bg-pink-600 text-white text-xs px-3 py-1 rounded-full font-medium">Featured</div>
                                )}
                                <div className="absolute top-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                                    {event.date}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-white font-semibold text-xl mb-2 line-clamp-2">{event.title}</h3>

                                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                                    <Clock size={16} />
                                    <span>{event.time}</span>
                                    <MapPin size={16} className="ml-3" />
                                    <span>{event.location}</span>
                                </div>

                                <div className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-1 text-violet-400">
                                        <Users size={16} />
                                        <span>{event.registered} registered</span>
                                    </div>
                                    <span className="text-emerald-400 font-medium">{event.spotsLeft} spots left</span>
                                </div>

                                <Link to={`/student/events/${event.id}`} className="mt-6 w-full py-3 bg-violet-600 hover:bg-violet-700 rounded-2xl font-semibold text-white transition-all block text-center">
                                    View Details
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}