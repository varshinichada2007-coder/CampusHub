import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bell, LogOut, ChevronDown, Shield, X, Check } from 'lucide-react';

export default function AdminNavbar({ sidebarOpen, setSidebarOpen }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showProfile, setShowProfile] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [adminNotifs, setAdminNotifs] = useState([]);
    const profileRef = useRef(null);
    const notifRef = useRef(null);

    // Load admin notifications from localStorage
    useEffect(() => {
        const load = () => {
            const saved = localStorage.getItem('admin_notifications');
            setAdminNotifs(saved ? JSON.parse(saved) : []);
        };
        load();
        // Poll every 3 seconds so new student requests appear in real time
        const interval = setInterval(load, 3000);
        return () => clearInterval(interval);
    }, []);

    const unreadCount = adminNotifs.filter(n => !n.read).length;

    const markRead = (id) => {
        const updated = adminNotifs.map(n => n.id === id ? { ...n, read: true } : n);
        setAdminNotifs(updated);
        localStorage.setItem('admin_notifications', JSON.stringify(updated));
    };

    const clearAll = () => {
        const updated = adminNotifs.map(n => ({ ...n, read: true }));
        setAdminNotifs(updated);
        localStorage.setItem('admin_notifications', JSON.stringify(updated));
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClick = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
            if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    return (
        <nav className="bg-[#0e0e16]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-[9999] overflow-visible">
            <div className="px-6 py-3 flex items-center justify-between text-white">

                {/* Left: Hamburger + Logo */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                        title="Toggle Sidebar"
                    >
                        <div className="flex flex-col gap-1.5 w-5">
                            <span className={`block h-0.5 bg-white transition-all duration-300 ${sidebarOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`block h-0.5 bg-white transition-all duration-300 ${sidebarOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`block h-0.5 bg-white transition-all duration-300 ${sidebarOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>

                    <Link to="/admin/dashboard" className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Shield size={16} className="text-white" />
                        </div>
                        <div>
                            <span className="text-lg font-bold tracking-tight">SmartCampus</span>
                            <span className="ml-2 text-[10px] bg-violet-600/30 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded-full font-medium">Admin</span>
                        </div>
                    </Link>
                </div>

                {/* Right: Notifications + Profile */}
                <div className="flex items-center gap-3">

                    {/* Notifications Bell */}
                    <div className="relative" ref={notifRef}>
                        <button
                            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                            className="relative p-2.5 hover:bg-white/10 rounded-xl transition-colors"
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 top-full mt-2 w-96 bg-[#16161f] border border-white/10 rounded-2xl shadow-2xl z-[9999]">
                                <div className="p-4 border-b border-white/5 flex justify-between items-center">
                                    <h3 className="font-semibold text-white flex items-center gap-2">
                                        <Bell size={16} className="text-amber-400" /> Admin Alerts
                                    </h3>
                                    {unreadCount > 0 && (
                                        <button onClick={clearAll} className="text-xs text-violet-400 hover:text-white">Mark all read</button>
                                    )}
                                </div>
                                <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
                                    {adminNotifs.length === 0 ? (
                                        <div className="p-8 text-center text-gray-500 text-sm">No admin alerts yet.</div>
                                    ) : (
                                        adminNotifs.map(n => (
                                            <div key={n.id} className={`p-4 border-b border-white/5 last:border-0 flex items-start justify-between gap-3 ${!n.read ? 'bg-violet-900/10' : ''}`}>
                                                <div className="flex items-start gap-3">
                                                    <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${!n.read ? 'bg-violet-400' : 'bg-gray-600'}`}></div>
                                                    <div>
                                                        <p className={`text-sm ${!n.read ? 'text-white font-medium' : 'text-gray-400'}`}>{n.message}</p>
                                                        <span className="text-xs text-gray-600 mt-1 block">{n.time}</span>
                                                    </div>
                                                </div>
                                                {!n.read && (
                                                    <button onClick={() => markRead(n.id)} className="text-violet-400 hover:text-white shrink-0 mt-0.5" title="Mark read">
                                                        <Check size={14} />
                                                    </button>
                                                )}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Profile */}
                    <div className="relative" ref={profileRef}>
                        <button
                            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                            className="flex items-center gap-3 hover:bg-white/10 px-3 py-2 rounded-xl transition"
                        >
                            <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                A
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-white text-sm font-semibold">{user?.name || 'Admin'}</p>
                                <p className="text-amber-400 text-xs font-medium">Administrator</p>
                            </div>
                            <ChevronDown size={14} className="text-gray-400 hidden md:block" />
                        </button>

                        {showProfile && (
                            <div className="absolute right-0 top-full mt-2 w-52 bg-[#16161f] border border-white/10 rounded-2xl shadow-2xl z-[9999]">
                                <div className="px-4 py-3 border-b border-white/5">
                                    <p className="text-white text-sm font-semibold">{user?.name || 'Admin'}</p>
                                    <p className="text-amber-400 text-xs">Administrator</p>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors rounded-b-2xl"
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
