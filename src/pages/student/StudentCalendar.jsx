import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentCalendar = () => {
    const navigate = useNavigate();
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    
    // Calendar grid data representing May 2026 based on the reference image
    const calendarDays = [
        // Week 1
        { date: 26, isCurrentMonth: false }, { date: 27, isCurrentMonth: false }, { date: 28, isCurrentMonth: false }, { date: 29, isCurrentMonth: false }, { date: 30, isCurrentMonth: false }, { date: 1, isCurrentMonth: true }, { date: 2, isCurrentMonth: true },
        // Week 2
        { date: 3, isCurrentMonth: true }, { date: 4, isCurrentMonth: true }, { date: 5, isCurrentMonth: true }, { date: 6, isCurrentMonth: true }, { date: 7, isCurrentMonth: true }, { date: 8, isCurrentMonth: true }, { date: 9, isCurrentMonth: true },
        // Week 3
        { date: 10, isCurrentMonth: true, event: { id: 1, title: 'Inter-College Sport...', type: 'sports', color: 'bg-orange-500' } }, 
        { date: 11, isCurrentMonth: true }, { date: 12, isCurrentMonth: true }, { date: 13, isCurrentMonth: true }, { date: 14, isCurrentMonth: true }, 
        { date: 15, isCurrentMonth: true, event: { id: 2, title: 'Annual Cultural Fes...', type: 'cultural', color: 'bg-purple-500' } }, 
        { date: 16, isCurrentMonth: true, isHighlighted: true },
        // Week 4
        { date: 17, isCurrentMonth: true }, { date: 18, isCurrentMonth: true }, { date: 19, isCurrentMonth: true }, { date: 20, isCurrentMonth: true }, 
        { date: 21, isCurrentMonth: true, event: { id: 3, title: 'AI & Machine Lear...', type: 'technical', color: 'bg-cyan-500' } }, 
        { date: 22, isCurrentMonth: true }, { date: 23, isCurrentMonth: true },
        // Week 5
        { date: 24, isCurrentMonth: true }, 
        { date: 25, isCurrentMonth: true, event: { id: 4, title: 'Hackathon 2026 - ...', type: 'technical', color: 'bg-cyan-500' } }, 
        { date: 26, isCurrentMonth: true }, { date: 27, isCurrentMonth: true }, { date: 28, isCurrentMonth: true }, { date: 29, isCurrentMonth: true }, { date: 30, isCurrentMonth: true },
        // Week 6
        { date: 31, isCurrentMonth: true }, { date: 1, isCurrentMonth: false }, { date: 2, isCurrentMonth: false }, { date: 3, isCurrentMonth: false }, { date: 4, isCurrentMonth: false }, { date: 5, isCurrentMonth: false }, { date: 6, isCurrentMonth: false },
    ];

    const handleEventClick = (e, eventId) => {
        e.stopPropagation();
        // Redirect to the specific event details page
        navigate(`/student/events/${eventId}`);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white p-6 md:p-8">
            <div className="max-w-6xl mx-auto">
                
                {/* Header */}
                <div className="mb-10 flex items-start gap-4">
                    <div className="mt-1 text-violet-400">
                        <CalendarIcon size={28} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold mb-1">Event Calendar</h1>
                        <p className="text-gray-400 text-sm">View all events by date</p>
                    </div>
                </div>

                {/* Calendar Container */}
                <div className="bg-[#13131a] rounded-2xl border border-white/5 overflow-hidden">
                    
                    {/* Month Navigator */}
                    <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#16161f]">
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition text-gray-400">
                            <ChevronLeft size={20} />
                        </button>
                        <h2 className="text-xl font-bold">May 2026</h2>
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition text-gray-400">
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Weekdays */}
                    <div className="grid grid-cols-7 border-b border-white/5 bg-[#16161f]">
                        {daysOfWeek.map(day => (
                            <div key={day} className="text-center text-xs font-semibold text-gray-500 py-4 border-r border-white/5 last:border-r-0">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7">
                        {calendarDays.map((dayObj, index) => {
                            // Determine borders
                            const isRightEdge = (index + 1) % 7 === 0;
                            const isBottomEdge = index >= calendarDays.length - 7;
                            
                            return (
                                <div 
                                    key={index}
                                    className={`
                                        min-h-[120px] p-3 transition-colors relative border-white/5
                                        ${!isRightEdge ? 'border-r' : ''}
                                        ${!isBottomEdge ? 'border-b' : ''}
                                        ${!dayObj.isCurrentMonth ? 'bg-[#0a0a0f]/50' : 'hover:bg-white/5'}
                                    `}
                                >
                                    {/* Date Number */}
                                    <div className="flex justify-start mb-2">
                                        <span className={`
                                            text-sm font-medium flex items-center justify-center w-7 h-7 rounded-full
                                            ${dayObj.isHighlighted ? 'bg-violet-600 text-white' : dayObj.isCurrentMonth ? 'text-gray-300' : 'text-gray-600'}
                                        `}>
                                            {dayObj.date}
                                        </span>
                                    </div>

                                    {/* Event Block */}
                                    {dayObj.event && (
                                        <div 
                                            onClick={(e) => handleEventClick(e, dayObj.event.id)}
                                            className={`
                                                ${dayObj.event.color} text-white text-[10px] md:text-xs font-medium px-2 py-1 md:py-1.5 rounded cursor-pointer truncate
                                                hover:opacity-90 transition-opacity absolute left-2 right-2 top-10 shadow-sm
                                            `}
                                            title={dayObj.event.title}
                                        >
                                            {dayObj.event.title}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-6 mt-6 px-2">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-cyan-500"></div>
                        <span className="text-xs text-gray-400">Technical</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-purple-500"></div>
                        <span className="text-xs text-gray-400">Cultural</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-orange-500"></div>
                        <span className="text-xs text-gray-400">Sports</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-emerald-500"></div>
                        <span className="text-xs text-gray-400">Workshop</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StudentCalendar;
