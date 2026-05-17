import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Send, Trash2, Clock, Bookmark, Download, Award, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEvents } from '../../context/EventContext';
import { useNotifications } from '../../context/NotificationContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useBookmarks } from '../../context/BookmarkContext';
import { useAttendance } from '../../context/AttendanceContext';

export default function EventDetails() {
    const { id } = useParams();
    const { user } = useAuth();
    const { events } = useEvents();
    const { addNotification } = useNotifications();
    const { registrations, allRegistrations, isRegistered, registerForEvent, unregisterFromEvent } = useRegistration();
    const { isBookmarked, toggleBookmark } = useBookmarks();
    const { attendance } = useAttendance();

    const [event, setEvent] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');

    // Feedback state
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedbackRating, setFeedbackRating] = useState(0);
    const [feedbackText, setFeedbackText] = useState('');
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

    useEffect(() => {
        const foundEvent = events.find(e => e.id.toString() === id);
        if (foundEvent) setEvent(foundEvent);

        // Check if feedback already submitted for this user
        const saved = localStorage.getItem(`feedback_${user?.id}_${id}`);
        if (saved) setFeedbackSubmitted(true);
    }, [id, user, events]);

    if (!event) return <div className="text-white text-center py-20 text-2xl">Event not found</div>;

    // Live registration count
    const newRegistrationsCount = allRegistrations.filter(r => r.eventId === event.id).length;
    const registeredCount = event.registered + newRegistrationsCount;
    const totalCapacity = event.capacity || (event.registered + event.spotsLeft);
    const spotsLeft = Math.max(0, totalCapacity - registeredCount);
    const isFull = spotsLeft === 0;
    const progressPercentage = Math.min(100, (registeredCount / totalCapacity) * 100);

    const registered = isRegistered(event.id);
    const bookmarked = isBookmarked(event.id);

    // Check if student attended this event
    const attended = attendance.some(a => a.eventId === event.id);

    const handleRegister = () => {
        if (isFull) return;
        registerForEvent(event, user?.name || 'Student');
        addNotification(`✅ Successfully registered for "${event.title}"!`);

        // Check if this registration fills the last spot
        if (spotsLeft === 1) {
            addNotification(`🔔 "${event.title}" is now fully booked! All spots have been filled.`);
        }
    };

    const handleUnregister = () => {
        unregisterFromEvent(event.id);
        addNotification(`You have unregistered from "${event.title}".`);
    };

    const handleBookmark = () => toggleBookmark(event.id, event.title);

    const handlePostComment = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        setComments([...comments, {
            id: Date.now(),
            text: newComment,
            author: user?.name || 'Student',
            time: 'Just now'
        }]);
        setNewComment('');
    };

    const handleDeleteComment = (commentId) => {
        setComments(comments.filter(c => c.id !== commentId));
    };

    const handleFeedbackSubmit = (e) => {
        e.preventDefault();
        if (!feedbackRating) return;

        const feedbackData = {
            id: Date.now(),
            eventId: event.id,
            eventTitle: event.title,
            rating: feedbackRating,
            comment: feedbackText,
            studentName: user?.name || 'Student',
            userId: user?.id,
            date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
        };

        // Save to localStorage for both student and admin views
        const existing = JSON.parse(localStorage.getItem('feedbacks') || '[]');
        localStorage.setItem('feedbacks', JSON.stringify([feedbackData, ...existing]));
        localStorage.setItem(`feedback_${user?.id}_${event.id}`, 'true');

        addNotification(`⭐ Thank you for your feedback on "${event.title}"!`);
        setFeedbackSubmitted(true);
        setShowFeedback(false);
    };

    return (
        <div className="pb-12">
            <Link to="/student/events" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} /> Back to Events
            </Link>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Hero Image */}
                    <div className="relative rounded-3xl overflow-hidden h-[380px] border border-white/5">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent"></div>

                        <div
                            onClick={handleBookmark}
                            className={`absolute top-6 right-6 backdrop-blur-md p-3 rounded-2xl cursor-pointer transition border ${bookmarked ? 'bg-violet-600/20 border-violet-500/50' : 'bg-[#16161f]/80 border-white/5 hover:bg-white/10'}`}
                        >
                            <Bookmark className={bookmarked ? 'text-violet-400 fill-violet-400' : 'text-violet-400'} size={24} />
                        </div>

                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="flex gap-3 mb-4">
                                <span className="px-4 py-1.5 bg-violet-600/20 text-violet-300 border border-violet-500/30 rounded-full text-sm font-medium backdrop-blur-md">Upcoming</span>
                                <span className="px-4 py-1.5 bg-pink-600/20 text-pink-300 border border-pink-500/30 rounded-full text-sm font-medium backdrop-blur-md">{event.category}</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{event.title}</h1>
                            <p className="text-gray-300 text-lg">{event.organizer || 'Cultural Society'}</p>
                        </div>
                    </div>

                    {/* Event Details */}
                    <div className="bg-[#16161f] rounded-3xl p-8 border border-white/5">
                        <h3 className="text-white text-xl font-semibold mb-6">Event Details</h3>
                        <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-8">
                            <div className="flex gap-4">
                                <Calendar className="text-violet-400 mt-1" size={24} />
                                <div><p className="text-gray-500 text-sm mb-1">Date</p><p className="text-white font-medium">{event.date}</p></div>
                            </div>
                            <div className="flex gap-4">
                                <Clock className="text-violet-400 mt-1" size={24} />
                                <div><p className="text-gray-500 text-sm mb-1">Time</p><p className="text-white font-medium">{event.time}</p></div>
                            </div>
                            <div className="flex gap-4">
                                <MapPin className="text-violet-400 mt-1" size={24} />
                                <div><p className="text-gray-500 text-sm mb-1">Venue</p><p className="text-white font-medium">{event.location}</p></div>
                            </div>
                            <div className="flex gap-4">
                                <Users className="text-violet-400 mt-1" size={24} />
                                <div>
                                    <p className="text-gray-500 text-sm mb-1">Seats</p>
                                    <p className={`font-medium ${isFull ? 'text-red-400' : 'text-white'}`}>
                                        {registeredCount}/{totalCapacity} {isFull && '• Full'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div>
                            <div className="flex justify-between text-xs text-gray-500 mb-2">
                                <span>Registration Progress</span>
                                <span className={isFull ? 'text-red-400 font-medium' : ''}>{isFull ? '🔴 Spots Filled' : `${spotsLeft} spots left`}</span>
                            </div>
                            <div className="w-full bg-white/5 rounded-full h-2.5">
                                <div
                                    className={`h-2.5 rounded-full transition-all duration-500 ${isFull ? 'bg-red-500' : 'bg-gradient-to-r from-violet-600 to-pink-500'}`}
                                    style={{ width: `${progressPercentage}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* About */}
                    <div className="bg-[#16161f] rounded-3xl p-8 border border-white/5">
                        <h3 className="text-white text-xl font-semibold mb-4">About this Event</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">{event.description}</p>
                        <div className="flex flex-wrap gap-3">
                            {['Cultural Awareness', 'Team Spirit', 'Creativity'].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300 border border-white/10">{tag}</span>
                            ))}
                        </div>
                    </div>

                    {/* Feedback Form (only for attended students) */}
                    {attended && (
                        <div className="bg-[#16161f] rounded-3xl p-8 border border-emerald-500/20">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-white text-xl font-semibold">Share Your Feedback</h3>
                                    <p className="text-gray-400 text-sm mt-1">You attended this event — let others know how it was!</p>
                                </div>
                                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                                    <Star className="text-emerald-400" size={20} />
                                </div>
                            </div>

                            {feedbackSubmitted ? (
                                <div className="text-center py-6">
                                    <div className="text-4xl mb-3">⭐</div>
                                    <p className="text-white font-semibold mb-1">Feedback Submitted!</p>
                                    <p className="text-gray-400 text-sm">Thank you for sharing your experience.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                                    {/* Star Rating */}
                                    <div>
                                        <p className="text-gray-400 text-sm mb-3">Overall Rating</p>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map(star => (
                                                <button
                                                    type="button"
                                                    key={star}
                                                    onClick={() => setFeedbackRating(star)}
                                                    className="transition-transform hover:scale-110"
                                                >
                                                    <Star
                                                        size={32}
                                                        className={star <= feedbackRating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-gray-400 text-sm mb-2">Your Review</p>
                                        <textarea
                                            value={feedbackText}
                                            onChange={(e) => setFeedbackText(e.target.value)}
                                            placeholder="What did you enjoy? What could be improved?"
                                            rows="4"
                                            className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-violet-500 text-white placeholder-gray-500 resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={!feedbackRating}
                                        className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-2xl font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        <Send size={18} /> Submit Feedback
                                    </button>
                                </form>
                            )}
                        </div>
                    )}

                    {/* Discussion */}
                    <div className="bg-[#16161f] rounded-3xl p-8 border border-white/5">
                        <h3 className="text-white text-2xl font-bold mb-2">Discussion</h3>
                        <p className="text-gray-400 mb-8">Ask questions, share excitement, find teammates.</p>

                        <form onSubmit={handlePostComment} className="flex gap-4 mb-8">
                            <input
                                type="text"
                                placeholder="What's on your mind?"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                className="flex-1 bg-[#0a0a0f] border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-violet-500 text-white placeholder-gray-500"
                            />
                            <button type="submit" className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-pink-500 to-orange-400 hover:opacity-90 transition-opacity flex-shrink-0">
                                <Send size={20} className="text-white" />
                            </button>
                        </form>

                        <div className="space-y-6">
                            {comments.length === 0 ? (
                                <p className="text-center text-gray-500 py-4">No comments yet — be the first to break the ice.</p>
                            ) : (
                                comments.map(comment => (
                                    <div key={comment.id} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 relative group">
                                        <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                                            {comment.author.charAt(0)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="text-white font-medium">{comment.author}</span>
                                                <span className="text-xs text-gray-500">{comment.time}</span>
                                            </div>
                                            <p className="text-gray-300">{comment.text}</p>
                                        </div>
                                        <button onClick={() => handleDeleteComment(comment.id)} className="absolute top-4 right-4 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    {/* Registration Box */}
                    <div className="bg-[#16161f] rounded-3xl p-8 border border-white/5">
                        <h3 className="text-white font-semibold mb-6">Registration</h3>

                        {registered ? (
                            <>
                                <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3 mb-4 text-sm font-medium">
                                    ✅ You are registered!
                                </div>
                                <button
                                    onClick={handleUnregister}
                                    className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-2xl font-semibold transition-all text-sm"
                                >
                                    Unregister
                                </button>
                            </>
                        ) : isFull ? (
                            <div className="text-center py-4">
                                <div className="text-red-400 text-3xl mb-2">🔴</div>
                                <p className="text-red-400 font-semibold">Spots Filled</p>
                                <p className="text-gray-500 text-sm mt-1">This event is fully booked.</p>
                            </div>
                        ) : (
                            <button
                                onClick={handleRegister}
                                className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-2xl font-semibold text-white transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                            >
                                Register Now
                            </button>
                        )}

                        <div className="mt-4 text-center text-xs text-gray-500">
                            <span className={isFull ? 'text-red-400' : ''}>{spotsLeft} / {totalCapacity} spots remaining</span>
                        </div>
                    </div>

                    {/* Event Pass (only when registered) */}
                    {registered && (
                        <div className="bg-[#16161f] rounded-3xl p-6 border border-violet-500/30 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-b from-violet-900/20 to-transparent pointer-events-none"></div>
                            <div className="relative z-10">
                                <p className="text-violet-400 text-xs font-bold tracking-widest text-center uppercase mb-2">Event Pass</p>
                                <h4 className="text-white font-bold text-center mb-1">{event.title}</h4>
                                <p className="text-gray-400 text-sm text-center mb-6">{user?.name || 'Student'}</p>

                                <div className="bg-white p-4 rounded-2xl mb-6 mx-auto w-48 h-48 flex items-center justify-center">
                                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=EVT-${event.id}-${user?.name || 'Student'}`} alt="QR Code" className="w-full h-full object-contain" />
                                </div>

                                <p className="text-gray-500 text-xs text-center mb-6">Show this QR code at the event entrance</p>

                                <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 border border-white/10">
                                    <Download size={16} /> Download QR
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Certificate Box */}
                    <div className="bg-gradient-to-br from-[#2a1b1b] to-[#16161f] rounded-3xl p-6 border border-orange-500/20 flex gap-4 items-start">
                        <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                            <Award className="text-orange-400" size={20} />
                        </div>
                        <div>
                            <p className="text-white font-medium mb-1">Certificate Available</p>
                            <p className="text-orange-200/60 text-sm">Upon attendance</p>
                        </div>
                    </div>

                    {/* Organizer Box */}
                    <div className="bg-[#16161f] rounded-3xl p-6 border border-white/5">
                        <h3 className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">Organizer</h3>
                        <p className="text-white font-medium mb-1">Event Coordinator</p>
                        <p className="text-gray-400 text-sm">{event.organizer || 'Cultural Society'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}