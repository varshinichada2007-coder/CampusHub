import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, CalendarDays, Scan, Users, BarChart3,
    Megaphone, MessageSquare, ChevronLeft, ChevronRight, Calendar
} from 'lucide-react';

const adminLinks = [
    { to: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/manage-events", icon: CalendarDays, label: "Manage Events" },
    { to: "/admin/qr-scanner", icon: Scan, label: "QR Scanner" },
    { to: "/admin/participants", icon: Users, label: "Participants" },
    { to: "/admin/analytics", icon: BarChart3, label: "Analytics" },
    { to: "/admin/calendar", icon: Calendar, label: "Calendar" },
    { to: "/admin/announcements", icon: Megaphone, label: "Announcements" },
    { to: "/admin/feedback", icon: MessageSquare, label: "Feedback" },
];

export default function AdminSidebar({ open, setOpen }) {
    const location = useLocation();

    return (
        <>
            {/* Overlay for mobile */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/50 z-[998] md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 h-screen bg-[#0e0e16] border-r border-white/10 z-[999] pt-16 transition-all duration-300 flex flex-col
                    ${open ? 'w-64' : 'w-0 md:w-16'} overflow-hidden`}
            >
                {/* Logo strip when collapsed */}
                <div className="flex-1 overflow-y-auto py-4">
                    <div className="space-y-1 px-2">
                        {adminLinks.map(({ to, icon: Icon, label }) => {
                            const isActive = location.pathname === to;
                            return (
                                <Link
                                    key={to}
                                    to={to}
                                    title={!open ? label : undefined}
                                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative
                                        ${isActive
                                            ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/30'
                                            : 'text-gray-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <Icon size={20} className="shrink-0" />
                                    <span className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${open ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'}`}>
                                        {label}
                                    </span>

                                    {/* Tooltip when collapsed */}
                                    {!open && (
                                        <div className="absolute left-full ml-2 px-3 py-1.5 bg-[#1a1a24] border border-white/10 rounded-lg text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                                            {label}
                                        </div>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Collapse toggle at bottom */}
                <div className="p-2 border-t border-white/10">
                    <button
                        onClick={() => setOpen(!open)}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all text-sm"
                        title={open ? 'Collapse' : 'Expand'}
                    >
                        {open ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                        {open && <span className="text-sm">Collapse</span>}
                    </button>
                </div>
            </aside>
        </>
    );
}
