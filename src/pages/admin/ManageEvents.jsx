import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, Edit2, Trash2, Clock, Users, X, Check, Save } from 'lucide-react';
import { useEvents } from '../../context/EventContext';
import { useRegistration } from '../../context/RegistrationContext';

// ---------- Edit Modal ----------
function EditModal({ event, onSave, onClose }) {
    const [form, setForm] = useState({
        title:       event.title       || '',
        category:    event.category    || '',
        club:        event.club        || '',
        date:        event.date        || '',
        time:        event.time        || '',
        location:    event.location    || '',
        capacity:    event.capacity    || '',
        status:      event.status      || 'Upcoming',
        description: event.description || '',
        image:       event.image       || '',
    });

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSave = (e) => {
        e.preventDefault();
        onSave(event.id, { ...form, capacity: parseInt(form.capacity) || event.capacity });
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[10000] flex items-center justify-center p-4" onClick={onClose}>
            <div
                className="bg-[#16161f] border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/5 sticky top-0 bg-[#16161f] rounded-t-3xl">
                    <div>
                        <h2 className="text-xl font-bold text-white">Edit Event</h2>
                        <p className="text-gray-400 text-xs mt-0.5">All changes are saved to storage</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSave} className="p-6 space-y-5">
                    {/* Title */}
                    <div>
                        <label className="block text-xs text-gray-400 mb-1.5 font-medium">Event Title *</label>
                        <input name="title" value={form.title} onChange={handleChange} required
                            className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                            placeholder="e.g. AI Summit 2026" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Category */}
                        <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Category</label>
                            <select name="category" value={form.category} onChange={handleChange}
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500">
                                <option>Technical</option>
                                <option>Cultural</option>
                                <option>Sports</option>
                                <option>Workshop</option>
                                <option>Academic</option>
                                <option>Social</option>
                            </select>
                        </div>
                        {/* Status */}
                        <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Status</label>
                            <select name="status" value={form.status} onChange={handleChange}
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500">
                                <option>Upcoming</option>
                                <option>Ongoing</option>
                                <option>Completed</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Club */}
                        <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Hosting Club</label>
                            <input name="club" value={form.club} onChange={handleChange}
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        </div>
                        {/* Date */}
                        <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Date *</label>
                            <input type="date" name="date" value={form.date} onChange={handleChange} required
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Time */}
                        <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Time</label>
                            <input name="time" value={form.time} onChange={handleChange}
                                placeholder="09:00 AM - 05:00 PM"
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        </div>
                        {/* Location */}
                        <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Location *</label>
                            <input name="location" value={form.location} onChange={handleChange} required
                                placeholder="Main Auditorium"
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                        </div>
                    </div>

                    {/* Capacity */}
                    <div>
                        <label className="block text-xs text-gray-400 mb-1.5 font-medium">Total Seats</label>
                        <input type="number" name="capacity" value={form.capacity} onChange={handleChange}
                            className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block text-xs text-gray-400 mb-1.5 font-medium">Poster Image URL</label>
                        <input type="url" name="image" value={form.image} onChange={handleChange}
                            placeholder="https://..."
                            className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500" />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs text-gray-400 mb-1.5 font-medium">Description</label>
                        <textarea name="description" value={form.description} onChange={handleChange}
                            rows="3" placeholder="Describe the event..."
                            className="w-full bg-[#0f0f17] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 resize-none" />
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose}
                            className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl font-medium transition-colors">
                            Cancel
                        </button>
                        <button type="submit"
                            className="flex-1 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                            <Save size={16} /> Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ---------- View Modal ----------
function ViewModal({ event, totalReg, onClose }) {
    const getStatusColor = (status) => {
        if (status === 'Upcoming') return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
        if (status === 'Ongoing')  return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
        if (status === 'Completed') return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
        return 'bg-white/10 text-white border-white/20';
    };

    const totalCapacity = event.capacity || event.totalSeats || 100;
    const spotsLeft = Math.max(0, totalCapacity - totalReg);
    const pct = Math.min(100, (totalReg / totalCapacity) * 100);

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[10000] flex items-center justify-center p-4" onClick={onClose}>
            <div
                className="bg-[#16161f] border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Hero */}
                <div className="relative h-44 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 overflow-hidden">
                    {event.image && <img src={event.image} alt={event.title} className="w-full h-full object-cover opacity-60" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16161f] to-transparent" />
                    <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 rounded-xl text-white transition-colors">
                        <X size={18} />
                    </button>
                    <div className="absolute bottom-4 left-6 right-6">
                        <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${getStatusColor(event.status || 'Upcoming')}`}>
                                {event.status || 'Upcoming'}
                            </span>
                            <span className="text-xs text-gray-400 bg-black/30 px-2 py-0.5 rounded-full">{event.category}</span>
                        </div>
                        <h2 className="text-xl font-bold text-white">{event.title}</h2>
                    </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500 text-xs mb-1">Club</p>
                            <p className="text-white font-medium">{event.club || '—'}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs mb-1">Date</p>
                            <p className="text-white font-medium">{event.date || '—'}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs mb-1">Time</p>
                            <p className="text-white font-medium">{event.time || '—'}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs mb-1">Location</p>
                            <p className="text-white font-medium">{event.location || '—'}</p>
                        </div>
                    </div>

                    {event.description && (
                        <div className="pt-2 border-t border-white/5">
                            <p className="text-gray-500 text-xs mb-1">Description</p>
                            <p className="text-gray-300 text-sm leading-relaxed">{event.description}</p>
                        </div>
                    )}

                    {/* Registration progress */}
                    <div className="pt-2 border-t border-white/5">
                        <div className="flex justify-between text-xs text-gray-400 mb-2">
                            <span className="flex items-center gap-1"><Users size={12} /> {totalReg} / {event.capacity || 100} registered</span>
                            <span>{spotsLeft} spots left</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-2">
                            <div className="bg-gradient-to-r from-violet-600 to-pink-500 h-2 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ---------- Main ManageEvents ----------
export default function ManageEvents() {
    const { events, updateEvent, deleteEvent } = useEvents();
    const { registrations } = useRegistration();
    const [searchTerm, setSearchTerm] = useState('');
    const [editingEvent, setEditingEvent] = useState(null);
    const [viewingEvent, setViewingEvent] = useState(null);

    const filteredEvents = events.filter(e => (e.title || '').toLowerCase().includes(searchTerm.toLowerCase()));

    const getStatusColor = (status) => {
        if (status === 'Upcoming')  return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
        if (status === 'Ongoing')   return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
        if (status === 'Completed') return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
        return 'bg-white/10 text-white border-white/20';
    };

    const handleStatusChange = (eventId, newStatus) => {
        updateEvent(eventId, { status: newStatus });
    };

    const handleSaveEdit = (id, updatedData) => {
        updateEvent(id, updatedData);
        setEditingEvent(null);
    };

    const handleDelete = (eventId) => {
        if (window.confirm('Are you sure you want to delete this event? This cannot be undone.')) {
            deleteEvent(eventId);
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-8">
            {/* Edit Modal */}
            {editingEvent && (
                <EditModal
                    event={editingEvent}
                    onSave={handleSaveEdit}
                    onClose={() => setEditingEvent(null)}
                />
            )}

            {/* View Modal */}
            {viewingEvent && (
                <ViewModal
                    event={viewingEvent}
                    totalReg={(viewingEvent.registered || 0) + registrations.filter(r => r.eventId === viewingEvent.id).length}
                    onClose={() => setViewingEvent(null)}
                />
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Manage Events</h1>
                    <p className="text-gray-400 text-sm">{events.length} total events</p>
                </div>
                <Link to="/admin/create-event" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm">
                    <Plus size={18} /> Create Event
                </Link>
            </div>

            {/* Search */}
            <div className="bg-[#16161f] border border-white/5 rounded-2xl p-4 mb-6 flex items-center gap-3">
                <Search size={20} className="text-gray-400 shrink-0" />
                <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-none outline-none text-white w-full placeholder-gray-500"
                />
            </div>

            {/* Event List */}
            <div className="space-y-4">
                {filteredEvents.map(event => {
                    const totalReg = (event.registered || 0) + registrations.filter(r => r.eventId === event.id).length;
                    const totalCapacity = event.capacity || event.totalSeats || 100;
                    const spotsLeft = Math.max(0, totalCapacity - totalReg);

                    return (
                        <div key={event.id} className="bg-[#16161f] border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-5">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
                                {/* Thumbnail */}
                                <div className="w-20 h-20 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-xl flex items-center justify-center shrink-0 border border-white/5 overflow-hidden">
                                    {event.image
                                        ? <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                                        : <span className="text-2xl font-bold text-white/30">{(event.title || 'U').charAt(0)}</span>
                                    }
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                        <h3 className="font-bold text-lg text-white truncate">{event.title}</h3>
                                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${getStatusColor(event.status || 'Upcoming')}`}>
                                            {event.status || 'Upcoming'}
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-2 truncate">
                                        {[event.category, event.club, event.date, event.location].filter(Boolean).join(' • ')}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                                        <span className="flex items-center gap-1.5"><Users size={13} /> {totalReg} / {totalCapacity} registered</span>
                                        <span className="flex items-center gap-1.5"><Clock size={13} /> {event.time || 'TBD'}</span>
                                        <span className={spotsLeft === 0 ? 'text-red-400 font-medium' : 'text-emerald-400'}>
                                            {spotsLeft === 0 ? '🔴 Full' : `${spotsLeft} spots left`}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                                    {/* Status Dropdown */}
                                    <select
                                        value={event.status || 'Upcoming'}
                                        onChange={(e) => handleStatusChange(event.id, e.target.value)}
                                        className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-violet-500 cursor-pointer"
                                    >
                                        <option value="Upcoming">Upcoming</option>
                                        <option value="Ongoing">Ongoing</option>
                                        <option value="Completed">Completed</option>
                                    </select>

                                    {/* View */}
                                    <button
                                        onClick={() => setViewingEvent(event)}
                                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors"
                                        title="View Event"
                                    >
                                        <Eye size={18} />
                                    </button>

                                    {/* Edit */}
                                    <button
                                        onClick={() => setEditingEvent(event)}
                                        className="p-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-lg transition-colors"
                                        title="Edit Event"
                                    >
                                        <Edit2 size={18} />
                                    </button>

                                    {/* Delete */}
                                    <button
                                        onClick={() => handleDelete(event.id)}
                                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                                        title="Delete Event"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {filteredEvents.length === 0 && (
                    <div className="text-center py-16 bg-[#16161f] border border-white/5 rounded-2xl">
                        <p className="text-gray-500">No events found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}