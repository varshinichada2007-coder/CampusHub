import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import ThemeToggle from './ThemeToggle';
import { Bell, User, LogOut, Check } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { notifications, markAsRead } = useNotifications();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-[9999] overflow-visible">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center">
                        <span className="text-white font-bold text-xl">S</span>
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-white">SmartCampus</span>
                </div>

                {/* Nav Links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white">
                    <Link to="/student/dashboard" className="hover:text-violet-400 transition">Home</Link>
                    <Link to="/student/events" className="hover:text-violet-400 transition">Events</Link>
                    <Link to="/student/clubs" className="hover:text-violet-400 transition">Clubs</Link>
                    <Link to="/student/calendar" className="hover:text-violet-400 transition">Calendar</Link>
                    <Link to="/student/leaderboard" className="hover:text-violet-400 transition">Leaderboard</Link>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4 overflow-visible">
                    <ThemeToggle />

                    {/* Notification */}
                    <div className="relative">
                        <button 
                            onClick={() => {
                                setShowNotifications(!showNotifications);
                                setShowProfile(false);
                            }} 
                            className="p-3 hover:bg-white/10 rounded-2xl transition relative"
                        >
                            <Bell size={22} className="text-white" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Notification Dropdown */}
                        {showNotifications && (
                            <div className="absolute right-0 top-full mt-2 w-80 bg-[#16161f] border border-white/10 rounded-2xl shadow-2xl z-[9999]" style={{maxHeight: '420px', overflowY: 'auto'}}>
                                <div className="p-4 border-b border-white/5 flex justify-between items-center">
                                    <h3 className="font-semibold text-white">Notifications</h3>
                                    <span className="text-xs text-violet-400 font-medium bg-violet-400/10 px-2 py-1 rounded-full">{unreadCount} New</span>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="p-6 text-center text-gray-500 text-sm">No notifications yet.</div>
                                    ) : (
                                        notifications.map(notification => (
                                            <div 
                                                key={notification.id} 
                                                className={`p-4 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors ${!notification.read ? 'bg-violet-900/10' : ''}`}
                                            >
                                                <div className="flex justify-between items-start gap-3">
                                                    <p className={`text-sm ${!notification.read ? 'text-white font-medium' : 'text-gray-300'}`}>
                                                        {notification.message}
                                                    </p>
                                                    {!notification.read && (
                                                        <button 
                                                            onClick={() => markAsRead(notification.id)}
                                                            className="text-violet-400 hover:text-white transition flex-shrink-0"
                                                            title="Mark as read"
                                                        >
                                                            <Check size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                                <span className="text-xs text-gray-500 mt-2 block">{notification.time}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Profile */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowProfile(!showProfile);
                                setShowNotifications(false);
                            }}
                            className="flex items-center gap-3 hover:bg-white/10 px-3 py-2 rounded-2xl transition"
                        >
                            <div className="w-9 h-9 bg-violet-600 rounded-full flex items-center justify-center text-white font-medium">
                                {user?.name?.[0] || 'V'}
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-white text-sm font-medium">{user?.name || "Varshini"}</p>
                                <p className="text-gray-400 text-xs">Student</p>
                            </div>
                        </button>
                        
                        {/* Dropdown Menu */}
                        {showProfile && (
                            <div className="absolute right-0 top-full mt-2 w-52 bg-[#16161f] border border-white/10 rounded-2xl shadow-2xl z-[9999]">
                                <Link 
                                    to="/student/profile" 
                                    onClick={() => setShowProfile(false)}
                                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    <User size={16} /> My Profile
                                </Link>
                                <button 
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors border-t border-white/5"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}