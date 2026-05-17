import { useState } from 'react';
import { Bell, Plus, Trash2, X } from 'lucide-react';
import { useAnnouncements } from '../../context/AnnouncementContext';
import { useEvents } from '../../context/EventContext';

export default function Announcements() {
    const { announcements, addAnnouncement, deleteAnnouncement } = useAnnouncements();
    const { events } = useEvents();
    
    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({ title: '', body: '', relatedEvent: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        addAnnouncement(formData);
        setFormData({ title: '', body: '', relatedEvent: '' });
        setIsAdding(false);
    };

    return (
        <div className="max-w-4xl mx-auto py-8 text-white">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <Bell className="text-amber-400" size={28} />
                        <h1 className="text-3xl font-bold">Announcements</h1>
                    </div>
                    <p className="text-gray-400 text-sm">{announcements.length} announcements</p>
                </div>
                {!isAdding && (
                    <button 
                        onClick={() => setIsAdding(true)}
                        className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2"
                    >
                        <Plus size={18} /> New
                    </button>
                )}
            </div>

            {/* Add Form */}
            {isAdding && (
                <div className="bg-[#16161f] border border-white/10 rounded-2xl p-6 mb-8 relative">
                    <button 
                        onClick={() => setIsAdding(false)}
                        className="absolute top-4 right-4 text-gray-500 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                    <h3 className="font-semibold mb-4 text-lg">Create Announcement</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input 
                                type="text" 
                                placeholder="Announcement Title" 
                                value={formData.title}
                                onChange={(e) => setFormData({...formData, title: e.target.value})}
                                className="w-full bg-[#1a1a24] border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
                                required
                            />
                        </div>
                        <div>
                            <textarea 
                                placeholder="Message details..." 
                                value={formData.body}
                                onChange={(e) => setFormData({...formData, body: e.target.value})}
                                rows="3"
                                className="w-full bg-[#1a1a24] border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
                                required
                            />
                        </div>
                        <div>
                            <select 
                                value={formData.relatedEvent}
                                onChange={(e) => setFormData({...formData, relatedEvent: e.target.value})}
                                className="w-full bg-[#1a1a24] border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 text-gray-300"
                            >
                                <option value="">No related event</option>
                                {events.map(e => (
                                    <option key={e.id} value={e.title}>{e.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex justify-end">
                            <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-xl font-medium">Post Announcement</button>
                        </div>
                    </form>
                </div>
            )}

            {/* List */}
            <div className="space-y-4">
                {announcements.map(a => (
                    <div key={a.id} className="bg-[#16161f] border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-6 relative group">
                        <h3 className="font-semibold text-lg text-white mb-2 pr-8">{a.title}</h3>
                        <p className="text-gray-400 text-sm mb-4 leading-relaxed">{a.body}</p>
                        
                        <div className="flex items-center gap-4 text-xs">
                            {a.relatedEvent && (
                                <span className="text-indigo-400 font-medium">Related: {a.relatedEvent}</span>
                            )}
                            <span className="text-gray-500">{a.date}</span>
                        </div>

                        <button 
                            onClick={() => deleteAnnouncement(a.id)}
                            className="absolute top-6 right-6 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Delete"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}

                {announcements.length === 0 && (
                    <div className="text-center py-12 text-gray-500 bg-[#16161f] rounded-2xl">
                        No announcements found.
                    </div>
                )}
            </div>
        </div>
    );
}