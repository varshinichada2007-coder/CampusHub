import { useState, useEffect } from 'react';
import { Star, MessageSquare, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function MyFeedback() {
    const { user } = useAuth();
    const [feedbacks, setFeedbacks] = useState([]);

    useEffect(() => {
        const all = JSON.parse(localStorage.getItem('feedbacks') || '[]');
        // Show only feedbacks submitted by this student
        const mine = all.filter(f => f.studentName === (user?.name || 'Student'));
        setFeedbacks(mine);
    }, [user]);

    const handleDelete = (id) => {
        const all = JSON.parse(localStorage.getItem('feedbacks') || '[]');
        const updated = all.filter(f => f.id !== id);
        localStorage.setItem('feedbacks', JSON.stringify(updated));
        setFeedbacks(feedbacks.filter(f => f.id !== id));
    };

    const renderStars = (rating) => (
        <div className="flex gap-1">
            {[1,2,3,4,5].map(s => (
                <Star key={s} size={16} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'} />
            ))}
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto py-8">
            <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="text-violet-400" size={28} />
                <h1 className="text-3xl font-bold text-white">My Feedback</h1>
            </div>
            <p className="text-gray-400 mb-8">Reviews you've submitted for events you attended</p>

            {feedbacks.length === 0 ? (
                <div className="text-center py-20 bg-[#16161f] rounded-2xl border border-white/5">
                    <div className="text-5xl mb-4">⭐</div>
                    <p className="text-white font-semibold mb-2">No feedback yet</p>
                    <p className="text-gray-500 text-sm">After attending an event, a feedback form will appear on the event page.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {feedbacks.map(fb => (
                        <div key={fb.id} className="bg-[#16161f] border border-white/5 hover:border-white/10 rounded-2xl p-6 relative group">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="text-white font-semibold text-lg">{fb.eventTitle}</h3>
                                    <p className="text-gray-500 text-xs mt-1">{fb.date}</p>
                                </div>
                                {renderStars(fb.rating)}
                            </div>
                            {fb.comment && (
                                <p className="text-gray-300 text-sm leading-relaxed border-t border-white/5 pt-4 mt-2">{fb.comment}</p>
                            )}
                            <button
                                onClick={() => handleDelete(fb.id)}
                                className="absolute top-5 right-5 text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
