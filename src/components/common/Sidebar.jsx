import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, Calendar, Users, Trophy, BookOpen } from 'lucide-react';

export default function Sidebar() {
    const { user } = useAuth();
    const location = useLocation();
    const isAdmin = user?.role === 'admin';

    const studentLinks = [
        { to: "/student/dashboard", icon: Home, label: "Home" },
        { to: "/student/events", icon: Calendar, label: "Events" },
        { to: "/student/clubs", icon: Users, label: "Clubs" },
        { to: "/student/calendar", icon: BookOpen, label: "Calendar" },
        { to: "/student/leaderboard", icon: Trophy, label: "Leaderboard" },
    ];

    const links = isAdmin ? [] : studentLinks; // Add admin links later if needed

    return (
        <div className="w-64 bg-[#16161f] border-r border-white/10 h-screen fixed left-0 top-0 pt-20 hidden md:block">
            <div className="px-6 py-8">
                <div className="space-y-2">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.to;
                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${isActive
                                        ? 'bg-violet-600 text-white'
                                        : 'hover:bg-white/10 text-gray-300'
                                    }`}
                            >
                                <Icon size={20} />
                                <span className="font-medium">{link.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}