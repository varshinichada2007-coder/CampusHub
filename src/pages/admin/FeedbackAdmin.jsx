import { useState, useEffect } from 'react';
import { Star, MessageSquare, Search, Filter, Trash2 } from 'lucide-react';
import { useEvents } from '../../context/EventContext';
import { seedData } from '../../data/seedData';

export default function FeedbackAdmin() {
    const { events } = useEvents();
    const [feedbacks, setFeedbacks] = useState([]);
    const [search, setSearch] = useState('');
    const [filterEvent, setFilterEvent] = useState('All');

    useEffect(() => {
        const saved = localStorage.getItem('feedbacks');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.length > 0) {
                setFeedbacks(parsed);
                return;
            }
        }
        setFeedbacks(seedData.feedbacks);
    }, []);

    const handleDelete = (id) => {
        const updated = feedbacks.filter(f => f.id !== id);
        setFeedbacks(updated);
        localStorage.setItem('feedbacks', JSON.stringify(updated));
    };

    const filtered = feedbacks.filter(fb => {
        const matchSearch = fb.studentName?.toLowerCase().includes(search.toLowerCase()) ||
                            fb.eventTitle?.toLowerCase().includes(search.toLowerCase());
        const matchEvent = filterEvent === 'All' || fb.eventTitle === filterEvent;
        return matchSearch && matchEvent;
    });

    const avgRating = feedbacks.length > 0
        ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
        : '—';

    const ratingCounts = [5, 4, 3, 2, 1].map(r => ({
        star: r,
        count: feedbacks.filter(f => f.rating === r).length
    }));

    const renderStars = (rating) => (
        <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
                <Star key={s} size={14} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-700'} />
            ))}
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto py-8 text-white">
            <div className="flex items-center gap-3 mb-1">
                <MessageSquare className="text-violet-400" size={28} />
                <h1 className="text-3xl font-bold">Feedback Management</h1>
            </div>
            <p className="text-gray-400 mb-8">Student reviews for attended events</p>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-violet-400">{feedbacks.length}</p>
                    <p className="text-gray-400 text-sm mt-1">Total Reviews</p>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-amber-400">{avgRating}</p>
                    <p className="text-gray-400 text-sm mt-1">Avg Rating</p>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-emerald-400">{feedbacks.filter(f => f.rating >= 4).length}</p>
                    <p className="text-gray-400 text-sm mt-1">Positive (4★+)</p>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-red-400">{feedbacks.filter(f => f.rating <= 2).length}</p>
                    <p className="text-gray-400 text-sm mt-1">Needs Attention</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left: rating breakdown */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6">
                    <h3 className="font-semibold mb-5">Rating Breakdown</h3>
                    {feedbacks.length === 0 ? (
                        <p className="text-gray-500 text-sm text-center py-8">No feedback yet</p>
                    ) : (
                        <div className="space-y-3">
                            {ratingCounts.map(({ star, count }) => (
                                <div key={star} className="flex items-center gap-3">
                                    <span className="text-xs text-gray-400 w-6">{star}★</span>
                                    <div className="flex-1 bg-white/5 rounded-full h-2">
                                        <div
                                            className="bg-amber-400 h-2 rounded-full transition-all"
                                            style={{ width: feedbacks.length ? `${(count / feedbacks.length) * 100}%` : '0%' }}
                                        />
                                    </div>
                                    <span className="text-xs text-gray-400 w-5 text-right">{count}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: feedback list */}
                <div className="lg:col-span-2">
                    {/* Filters */}
                    <div className="flex gap-3 mb-4">
                        <div className="flex-1 bg-[#16161f] border border-white/5 rounded-xl px-4 py-2.5 flex items-center gap-2">
                            <Search size={16} className="text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search by student or event..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="bg-transparent outline-none text-white text-sm w-full placeholder-gray-600"
                            />
                        </div>
                        <select
                            value={filterEvent}
                            onChange={e => setFilterEvent(e.target.value)}
                            className="bg-[#16161f] border border-white/5 rounded-xl px-3 py-2.5 text-sm text-gray-300 focus:outline-none"
                        >
                            <option value="All">All Events</option>
                            {events.map(e => <option key={e.id} value={e.title}>{e.title}</option>)}
                        </select>
                    </div>

                    <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                        {filtered.length === 0 ? (
                            <div className="text-center py-16 bg-[#16161f] border border-white/5 rounded-2xl">
                                <div className="text-4xl mb-3">⭐</div>
                                <p className="text-gray-400 font-medium">No feedback found</p>
                                <p className="text-gray-600 text-sm mt-1">Feedback from students will appear here after events.</p>
                            </div>
                        ) : (
                            filtered.map(fb => (
                                <div key={fb.id} className="bg-[#16161f] border border-white/5 hover:border-white/10 rounded-2xl p-5 relative group">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-violet-600/30 rounded-full flex items-center justify-center text-violet-300 font-bold text-sm">
                                                {(fb.studentName || 'S').charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-white font-medium text-sm">{fb.studentName}</p>
                                                <p className="text-gray-500 text-xs">{fb.eventTitle} • {fb.date}</p>
                                            </div>
                                        </div>
                                        {renderStars(fb.rating)}
                                    </div>
                                    {fb.comment && (
                                        <p className="text-gray-300 text-sm leading-relaxed pl-12">"{fb.comment}"</p>
                                    )}
                                    <button
                                        onClick={() => handleDelete(fb.id)}
                                        className="absolute top-4 right-4 text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                        title="Delete feedback"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}