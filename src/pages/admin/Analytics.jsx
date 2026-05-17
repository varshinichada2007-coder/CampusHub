import { BarChart3 } from 'lucide-react';
import { useEvents } from '../../context/EventContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useAttendance } from '../../context/AttendanceContext';
import { seedData } from '../../data/seedData';

export default function Analytics() {
    const { events } = useEvents();
    const { registrations } = useRegistration();
    const { attendance } = useAttendance();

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

    // Calculate dynamic registrations and attendance rates
    const totalEvents = events.length;
    const totalRegistrations = events.reduce((sum, e) => sum + (e.registered || 0), 0) + registrations.length;
    const mockAttendanceCount = events.reduce((sum, e) => sum + Math.round((e.registered || 0) * 0.75), 0);
    const totalAttendance = mockAttendanceCount + attendance.length;
    const attendanceRate = totalRegistrations > 0 ? Math.round((totalAttendance / totalRegistrations) * 100) : 0;

    // Precompute chart metrics for registrations vs attendance
    const chartEvents = events.slice(0, 6).map(event => {
        const totalReg = (event.registered || 0) + registrations.filter(r => r.eventId === event.id).length;
        const initialAttended = Math.round((event.registered || 0) * 0.75);
        const attended = initialAttended + attendance.filter(a => a.eventId === event.id).length;
        return { event, totalReg, attended };
    });
    const maxReg = Math.max(...chartEvents.map(s => s.totalReg), 1);

    // Count ratings from 1 to 5 using seed ratings and dynamic feedbacks
    const ratingCounts = { 1: 1, 2: 2, 3: 5, 4: 25, 5: 68 }; 
    feedbacks.forEach(f => {
        if (ratingCounts[f.rating] !== undefined) {
            ratingCounts[f.rating]++;
        }
    });
    const maxRatingCount = Math.max(...Object.values(ratingCounts), 1);

    // Calculate Category Distribution by total registrations
    const categories = events.reduce((acc, event) => {
        const totalReg = (event.registered || 0) + registrations.filter(r => r.eventId === event.id).length;
        acc[event.category] = (acc[event.category] || 0) + totalReg;
        return acc;
    }, {});

    const catColors = {
        'Technical': '#8b5cf6', // violet-500
        'Cultural': '#d946ef',  // fuchsia-500
        'Sports': '#10b981',    // emerald-500
        'Workshop': '#f59e0b',  // amber-500
        'Academic': '#3b82f6',  // blue-500
        'Social': '#ef4444',    // red-500
    };

    return (
        <div className="max-w-7xl mx-auto py-8 text-white">
            <div className="flex items-center gap-3 mb-1">
                <BarChart3 className="text-violet-400" size={32} />
                <h1 className="text-3xl font-bold">Analytics</h1>
            </div>
            <p className="text-gray-400 mb-8">Platform performance overview</p>

            {/* Top Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-violet-500/30 transition-colors">
                    <span className="text-4xl font-bold text-violet-400 mb-2">{totalEvents}</span>
                    <span className="text-gray-400 text-sm">Total Events</span>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-fuchsia-500/30 transition-colors">
                    <span className="text-4xl font-bold text-fuchsia-400 mb-2">{totalRegistrations}</span>
                    <span className="text-gray-400 text-sm">Total Registrations</span>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-emerald-500/30 transition-colors">
                    <span className="text-4xl font-bold text-emerald-400 mb-2">{attendanceRate}%</span>
                    <span className="text-gray-400 text-sm">Attendance Rate</span>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-amber-500/30 transition-colors">
                    <span className="text-4xl font-bold text-amber-400 mb-2">{avgRating}/5</span>
                    <span className="text-gray-400 text-sm">Avg Rating</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Registrations vs Attendance Chart */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 lg:col-span-2 flex flex-col">
                    <h3 className="font-semibold mb-6">Registrations vs Attendance</h3>
                    
                    <div className="flex-1 flex items-end gap-4 md:gap-8 mt-4 relative h-64 border-b border-l border-white/10 pl-6 pb-2">
                        {/* Y-Axis Labels */}
                        <div className="absolute left-[-25px] top-0 bottom-0 flex flex-col justify-between text-[10px] text-gray-500 py-2">
                            <span>{Math.round(maxReg)}</span>
                            <span>{Math.round(maxReg * 0.75)}</span>
                            <span>{Math.round(maxReg * 0.5)}</span>
                            <span>{Math.round(maxReg * 0.25)}</span>
                            <span>0</span>
                        </div>

                        {chartEvents.map(({ event, totalReg, attended }) => {
                            const regHeight = (totalReg / maxReg) * 100;
                            const attHeight = (attended / maxReg) * 100;

                            return (
                                <div key={event.id} className="flex-1 flex items-end justify-center gap-1 group relative h-full">
                                    <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 bg-[#2a2a35] text-xs py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-xl border border-white/10">
                                        <p className="font-bold text-white mb-1">{event.title}</p>
                                        <p className="text-indigo-400 font-medium">Registered : {totalReg}</p>
                                        <p className="text-emerald-400 font-medium">Attended : {attended}</p>
                                    </div>

                                    <div className="w-1/2 max-w-[50px] bg-indigo-500 rounded-t-sm transition-all duration-500" style={{ height: `${regHeight}%`, minHeight: totalReg > 0 ? '4px' : '0' }}></div>
                                    <div className="w-1/2 max-w-[50px] bg-emerald-500 rounded-t-sm transition-all duration-500" style={{ height: `${attHeight}%`, minHeight: attended > 0 ? '4px' : '0' }}></div>

                                    <div className="absolute -bottom-6 text-[10px] text-gray-500 truncate w-full text-center">
                                        {(event.title || 'Event').substring(0, 15)}...
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Categories Doughnut Chart (CSS Based) */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6 flex flex-col">
                    <h3 className="font-semibold mb-6">Events by Category</h3>
                    
                    <div className="flex-1 flex flex-col items-center justify-center">
                        <div className="relative w-48 h-48 mb-6">
                            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                                {/* Base Circle */}
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1f1f2e" strokeWidth="20" />
                                
                                {Object.entries(categories).map(([cat, count], idx, arr) => {
                                    const total = Object.values(categories).reduce((a, b) => a + b, 0);
                                    if (total === 0) return null;
                                    
                                    const percentage = (count / total) * 100;
                                    const circumference = 2 * Math.PI * 40;
                                    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
                                    
                                    let offset = 0;
                                    for(let i=0; i<idx; i++) {
                                        offset += (Object.values(categories)[i] / total) * circumference;
                                    }

                                    return (
                                        <circle 
                                            key={cat}
                                            cx="50" cy="50" r="40" 
                                            fill="transparent" 
                                            stroke={catColors[cat] || '#6366f1'} 
                                            strokeWidth="20" 
                                            strokeDasharray={strokeDasharray}
                                            strokeDashoffset={-offset}
                                            className="transition-all duration-1000 hover:opacity-80"
                                        />
                                    );
                                })}
                            </svg>
                            {/* Inner hole */}
                            <div className="absolute inset-0 m-auto w-24 h-24 bg-[#16161f] rounded-full flex flex-col items-center justify-center">
                                <span className="text-xl font-bold">{totalRegistrations}</span>
                                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Regs</span>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex flex-wrap justify-center gap-4 text-xs">
                            {Object.entries(categories).map(([cat, count]) => (
                                <div key={cat} className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: catColors[cat] || '#6366f1' }}></div>
                                    <span className="text-gray-400">{cat}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Rating Distribution */}
            <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6">
                <h3 className="font-semibold mb-6">Rating Distribution</h3>
                <div className="h-48 border-b border-l border-white/10 relative pl-6 pb-2">
                     <div className="absolute left-[-20px] top-0 bottom-0 flex flex-col justify-between text-[10px] text-gray-500 py-2">
                        <span>{Math.round(maxRatingCount)}</span>
                        <span>{Math.round(maxRatingCount * 0.75)}</span>
                        <span>{Math.round(maxRatingCount * 0.5)}</span>
                        <span>{Math.round(maxRatingCount * 0.25)}</span>
                        <span>0</span>
                    </div>
                    
                    {/* Dynamic Bar Graph */}
                    <div className="w-full h-full flex items-end justify-between px-8 gap-4">
                        {[1, 2, 3, 4, 5].map(star => {
                            const count = ratingCounts[star];
                            const height = (count / maxRatingCount) * 100;
                            return (
                                <div key={star} className="flex-1 flex flex-col items-center gap-2 group relative">
                                    <div className="absolute -top-10 bg-[#2a2a35] text-[10px] text-white py-1.5 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-xl border border-white/10">
                                        {count} {count === 1 ? 'rating' : 'ratings'}
                                    </div>
                                    <div className="w-full bg-amber-500/80 hover:bg-amber-400 rounded-t-md transition-all duration-500" style={{ height: `${height}%`, minHeight: count > 0 ? '4px' : '0' }}></div>
                                    <span className="text-xs text-gray-400 mt-1">{star}★</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}