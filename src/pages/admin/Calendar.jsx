import { useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEvents } from '../../context/EventContext';

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEK_DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export default function AdminCalendar() {
    const { events } = useEvents();
    const today = new Date();
    const [year, setYear]   = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth()); // 0-indexed
    const [selectedDay, setSelectedDay] = useState(null);

    const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); setSelectedDay(null); };
    const nextMonth = () => { if (month === 11) { setMonth(0);  setYear(y => y + 1); } else setMonth(m => m + 1); setSelectedDay(null); };

    // Map events to their day numbers for this month/year
    const eventsByDay = {};
    events.forEach(e => {
        if (!e.date) return;
        const d = new Date(e.date);
        if (d.getFullYear() === year && d.getMonth() === month) {
            const day = d.getDate();
            if (!eventsByDay[day]) eventsByDay[day] = [];
            eventsByDay[day].push(e);
        }
    });

    const selectedEvents = selectedDay ? (eventsByDay[selectedDay] || []) : [];
    const todayDay = today.getFullYear() === year && today.getMonth() === month ? today.getDate() : null;

    // Status color
    const statusColor = (s) => {
        if (s === 'Upcoming')  return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
        if (s === 'Ongoing')   return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
        if (s === 'Completed') return 'bg-gray-500/20 text-gray-400 border-gray-500/20';
        return 'bg-white/10 text-gray-300';
    };

    // Cells: empty leading + day cells
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    return (
        <div className="max-w-6xl mx-auto py-8 text-white">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <CalendarDays className="text-violet-400" size={28} />
                        <h1 className="text-3xl font-bold">Event Calendar</h1>
                    </div>
                    <p className="text-gray-400 text-sm">{Object.values(eventsByDay).flat().length} events this month</p>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={prevMonth} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ChevronLeft size={20} /></button>
                    <span className="text-lg font-semibold min-w-[160px] text-center">{MONTH_NAMES[month]} {year}</span>
                    <button onClick={nextMonth} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ChevronRight size={20} /></button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Calendar Grid */}
                <div className="lg:col-span-2 bg-[#16161f] border border-white/5 rounded-2xl p-5">
                    {/* Weekday headers */}
                    <div className="grid grid-cols-7 mb-3">
                        {WEEK_DAYS.map(d => (
                            <div key={d} className="text-center text-xs font-medium text-gray-500 py-2">{d}</div>
                        ))}
                    </div>

                    {/* Day cells */}
                    <div className="grid grid-cols-7 gap-1">
                        {cells.map((day, idx) => {
                            if (!day) return <div key={`empty-${idx}`} />;
                            const hasEvents = !!eventsByDay[day];
                            const isToday = day === todayDay;
                            const isSelected = day === selectedDay;
                            return (
                                <motion.button
                                    key={day}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedDay(isSelected ? null : day)}
                                    className={`relative aspect-square flex flex-col items-center justify-center rounded-xl text-sm font-medium transition-all
                                        ${isSelected ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40' :
                                          isToday ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30' :
                                          hasEvents ? 'hover:bg-white/10 text-white border border-white/5' :
                                          'hover:bg-white/5 text-gray-400'}`}
                                >
                                    {day}
                                    {hasEvents && (
                                        <span className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-violet-400'}`} />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5 text-xs text-gray-500">
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-violet-400 inline-block"></span> Has events</span>
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-violet-600 inline-block border border-violet-400"></span> Today</span>
                    </div>
                </div>

                {/* Event Detail Panel */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 flex flex-col">
                    {selectedDay ? (
                        <>
                            <h3 className="font-semibold text-white mb-1">
                                {MONTH_NAMES[month]} {selectedDay}, {year}
                            </h3>
                            <p className="text-gray-500 text-xs mb-5">{selectedEvents.length === 0 ? 'No events scheduled' : `${selectedEvents.length} event${selectedEvents.length > 1 ? 's' : ''}`}</p>

                            {selectedEvents.length === 0 ? (
                                <div className="flex-1 flex items-center justify-center">
                                    <p className="text-gray-600 text-sm">No events on this day</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {selectedEvents.map(e => (
                                        <div key={e.id} className="bg-[#1a1a26] border border-white/5 rounded-xl p-4">
                                            <div className="flex items-start justify-between mb-2 gap-2">
                                                <p className="text-white font-medium text-sm leading-snug">{e.title}</p>
                                                <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusColor(e.status || 'Upcoming')}`}>
                                                    {e.status || 'Upcoming'}
                                                </span>
                                            </div>
                                            <p className="text-gray-500 text-xs">{e.club}</p>
                                            <p className="text-gray-500 text-xs mt-1">{e.time || 'TBD'} • {e.location || 'TBD'}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <CalendarDays className="text-gray-700 mb-3" size={40} />
                            <p className="text-gray-500 text-sm">Click a date to see events</p>
                        </div>
                    )}

                    {/* Upcoming events summary */}
                    <div className="mt-5 pt-4 border-t border-white/5">
                        <p className="text-xs font-medium text-gray-400 mb-3">All events this month</p>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                            {Object.entries(eventsByDay).sort((a, b) => Number(a[0]) - Number(b[0])).map(([day, evs]) =>
                                evs.map(e => (
                                    <div key={e.id} className="flex items-center gap-2 text-xs">
                                        <span className="text-violet-400 font-bold w-5 shrink-0">{day}</span>
                                        <span className="text-gray-400 truncate">{e.title}</span>
                                    </div>
                                ))
                            )}
                            {Object.keys(eventsByDay).length === 0 && (
                                <p className="text-gray-600 text-xs">No events this month</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}