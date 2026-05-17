import { Link } from "react-router-dom";
import { Calendar, Users, CheckCircle2, Star, Plus, Scan, LayoutList, BarChart3, Bell, MessageSquare } from "lucide-react";
import { useEvents } from "../../context/EventContext";
import { useRegistration } from "../../context/RegistrationContext";
import { useAttendance } from "../../context/AttendanceContext";
import { seedData } from "../../data/seedData";

const AdminDashboard = () => {
    const { events } = useEvents();
    const { registrations } = useRegistration();
    const { attendance, isAttended } = useAttendance();

    // Calculate dynamic rating stats
    const savedFeedbacks = localStorage.getItem('feedbacks');
    const feedbacks = savedFeedbacks && JSON.parse(savedFeedbacks).length > 0
        ? JSON.parse(savedFeedbacks)
        : seedData.feedbacks;
    const seedTotalRating = (1*1) + (2*2) + (3*5) + (4*25) + (5*68); // 460
    const seedCount = 101;
    const totalRatingSum = seedTotalRating + feedbacks.reduce((sum, f) => sum + f.rating, 0);
    const totalRatingCount = seedCount + feedbacks.length;
    const avgRating = (totalRatingSum / totalRatingCount).toFixed(1);

    // Calculate dynamic registration and attendance stats
    const totalRegistrations = events.reduce((sum, e) => sum + (e.registered || 0), 0) + registrations.length;
    const mockAttendanceCount = events.reduce((sum, e) => sum + Math.round((e.registered || 0) * 0.75), 0);
    const totalAttendance = mockAttendanceCount + attendance.length;
    const attendanceRate = totalRegistrations ? Math.round((totalAttendance / totalRegistrations) * 100) : 0;

    const stats = [
        { title: "Total Events", value: events.length, subtext: `${events.filter(e => e.status !== 'Completed').length} upcoming`, icon: Calendar, color: "bg-indigo-600/20 text-indigo-400" },
        { title: "Total Participants", value: totalRegistrations, subtext: "All registrations", icon: Users, color: "bg-purple-600/20 text-purple-400" },
        { title: "Attendance Marked", value: totalAttendance, subtext: `${attendanceRate}% rate`, icon: CheckCircle2, color: "bg-emerald-600/20 text-emerald-400" },
        { title: "Avg Rating", value: `${avgRating}/5`, subtext: `${totalRatingCount} reviews`, icon: Star, color: "bg-amber-600/20 text-amber-400" },
    ];

    const quickActions = [
        { title: "Create Event", icon: Plus, path: "/admin/create-event" },
        { title: "QR Scanner", icon: Scan, path: "/admin/qr-scanner" },
        { title: "Manage Events", icon: LayoutList, path: "/admin/manage-events" },
        { title: "Analytics", icon: BarChart3, path: "/admin/analytics" },
        { title: "Announcements", icon: Bell, path: "/admin/announcements" },
        { title: "Feedback", icon: MessageSquare, path: "/admin/feedback" },
    ];

    // Precompute chart metrics
    const chartEvents = events.slice(0, 5).map(event => {
        const totalReg = (event.registered || 0) + registrations.filter(r => r.eventId === event.id).length;
        const initialAttended = Math.round((event.registered || 0) * 0.75);
        const attended = initialAttended + attendance.filter(a => a.eventId === event.id).length;
        return { event, totalReg, attended };
    });
    const maxReg = Math.max(...chartEvents.map(s => s.totalReg), 1);

    // Get up to 5 recent registrations
    const recentRegistrations = [...registrations].reverse().slice(0, 5);

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-1">Admin Dashboard</h1>
                        <p className="text-gray-400 text-sm">Manage events, attendance, and analytics</p>
                    </div>
                    <Link to="/admin/create-event" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm">
                        <Plus size={18} /> Create Event
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-[#16161f] border border-white/5 rounded-2xl p-6 flex items-start justify-between">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
                                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                                <p className="text-gray-500 text-xs">{stat.subtext}</p>
                            </div>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Registrations Overview Chart */}
                    <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 lg:col-span-2 flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-semibold flex items-center gap-2">
                                <BarChart3 size={18} className="text-gray-400" /> Registrations Overview
                            </h3>
                            <Link to="/admin/analytics" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">Full analytics &rarr;</Link>
                        </div>
                        
                        {/* Custom Bar Chart */}
                        <div className="flex-1 flex items-end gap-2 md:gap-6 mt-4 relative h-64 border-b border-l border-white/10 pl-4 pb-2">
                            {/* Y-Axis Labels */}
                            <div className="absolute left-[-20px] top-0 bottom-0 flex flex-col justify-between text-[10px] text-gray-500 py-2">
                                <span>{Math.round(maxReg)}</span>
                                <span>{Math.round(maxReg * 0.75)}</span>
                                <span>{Math.round(maxReg * 0.5)}</span>
                                <span>{Math.round(maxReg * 0.25)}</span>
                                <span>0</span>
                            </div>

                            {/* Chart Bars */}
                            {chartEvents.map(({ event, totalReg, attended }) => {
                                // Calculate height percentages (relative to maxReg)
                                const regHeight = (totalReg / maxReg) * 100;
                                const attHeight = (attended / maxReg) * 100;

                                return (
                                    <div key={event.id} className="flex-1 flex items-end justify-center gap-1 group relative h-full">
                                        {/* Tooltip */}
                                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-[#2a2a35] text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-xl">
                                            <p className="font-bold mb-1">{event.title}</p>
                                            <p className="text-indigo-300">Reg: {totalReg}</p>
                                            <p className="text-emerald-300">Att: {attended}</p>
                                        </div>

                                        {/* Bars */}
                                        <div 
                                            className="w-1/2 max-w-[40px] bg-indigo-500 rounded-t-sm transition-all duration-500"
                                            style={{ height: `${regHeight}%`, minHeight: totalReg > 0 ? '4px' : '0' }}
                                        ></div>
                                        <div 
                                            className="w-1/2 max-w-[40px] bg-emerald-500 rounded-t-sm transition-all duration-500"
                                            style={{ height: `${attHeight}%`, minHeight: attended > 0 ? '4px' : '0' }}
                                        ></div>

                                        {/* X-Axis Label */}
                                        <div className="absolute -bottom-6 text-[10px] text-gray-500 truncate w-full text-center">
                                            {(event.title || 'Event').substring(0, 15)}...
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Actions List */}
                    <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6">
                        <h3 className="font-semibold mb-6">Quick Actions</h3>
                        <div className="space-y-2">
                            {quickActions.map((action, index) => (
                                <Link 
                                    key={index}
                                    to={action.path}
                                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group"
                                >
                                    <div className="flex items-center gap-3 text-gray-300 group-hover:text-white transition-colors">
                                        <action.icon size={18} className={action.color} />
                                        <span className="text-sm font-medium">{action.title}</span>
                                    </div>
                                    <span className="text-gray-600 group-hover:text-gray-400 transition-colors">&rarr;</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Registrations */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                        <h3 className="font-semibold">Recent Registrations</h3>
                        <Link to="/admin/participants" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">View all &rarr;</Link>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-400">
                            <thead className="text-xs uppercase bg-[#1a1a24] text-gray-500 border-b border-white/5">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Student</th>
                                    <th className="px-6 py-4 font-medium">Event</th>
                                    <th className="px-6 py-4 font-medium">Reg ID</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentRegistrations.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                            No registrations found.
                                        </td>
                                    </tr>
                                ) : (
                                    recentRegistrations.map((reg) => {
                                        const present = isAttended(reg.registrationId);
                                        return (
                                            <tr key={reg.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-white">{reg.studentName || 'Student'}</div>
                                                    <div className="text-xs text-gray-500">{reg.studentEmail || 'student@campus.edu'}</div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-300">{reg.eventTitle}</td>
                                                <td className="px-6 py-4 font-mono text-xs">{reg.registrationId}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        present 
                                                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                                        : 'bg-white/5 text-gray-400 border border-white/10'
                                                    }`}>
                                                        {present ? 'Present' : 'Not Marked'}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;