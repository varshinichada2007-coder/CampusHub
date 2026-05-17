import { useState } from 'react';
import { Search, Users, CheckCircle2, Clock, Download } from 'lucide-react';
import { useEvents } from '../../context/EventContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useAttendance } from '../../context/AttendanceContext';

export default function Participants() {
    const { events } = useEvents();
    const { registrations } = useRegistration();
    const { attendance } = useAttendance();

    const [search, setSearch] = useState('');
    const [filterEvent, setFilterEvent] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');

    // Build merged participant rows
    const participants = registrations.map(reg => {
        const attended = attendance.some(a => a.registrationId === reg.registrationId);
        return {
            id: reg.id,
            registrationId: reg.registrationId,
            studentName: reg.studentName || 'Student',
            eventId: reg.eventId,
            eventTitle: reg.eventTitle,
            date: new Date(reg.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: attended ? 'Present' : 'Registered',
        };
    });

    const filtered = participants.filter(p => {
        const matchSearch = p.studentName.toLowerCase().includes(search.toLowerCase()) ||
                            p.registrationId?.toLowerCase().includes(search.toLowerCase()) ||
                            p.eventTitle?.toLowerCase().includes(search.toLowerCase());
        const matchEvent = filterEvent === 'All' || p.eventTitle === filterEvent;
        const matchStatus = filterStatus === 'All' || p.status === filterStatus;
        return matchSearch && matchEvent && matchStatus;
    });

    const presentCount = participants.filter(p => p.status === 'Present').length;

    return (
        <div className="max-w-7xl mx-auto py-8 text-white">
            <div className="flex items-center gap-3 mb-1">
                <Users className="text-violet-400" size={28} />
                <h1 className="text-3xl font-bold">Participants</h1>
            </div>
            <p className="text-gray-400 mb-8">All registered students across events</p>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-violet-400">{participants.length}</p>
                    <p className="text-gray-400 text-sm mt-1">Total Registrations</p>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-emerald-400">{presentCount}</p>
                    <p className="text-gray-400 text-sm mt-1">Attended</p>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-amber-400">{participants.length - presentCount}</p>
                    <p className="text-gray-400 text-sm mt-1">Not Yet Attended</p>
                </div>
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-5 text-center">
                    <p className="text-3xl font-bold text-fuchsia-400">
                        {participants.length > 0 ? Math.round((presentCount / participants.length) * 100) : 0}%
                    </p>
                    <p className="text-gray-400 text-sm mt-1">Attendance Rate</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-5">
                <div className="flex-1 min-w-[200px] bg-[#16161f] border border-white/5 rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <Search size={16} className="text-gray-500 shrink-0" />
                    <input
                        type="text"
                        placeholder="Search by name, ID or event..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="bg-transparent outline-none text-white text-sm w-full placeholder-gray-600"
                    />
                </div>
                <select
                    value={filterEvent}
                    onChange={e => setFilterEvent(e.target.value)}
                    className="bg-[#16161f] border border-white/5 rounded-xl px-3 py-2.5 text-sm text-gray-300 focus:outline-none"
                >
                    <option value="All">All Events</option>
                    {events.map(e => <option key={e.id} value={e.title}>{e.title}</option>)}
                </select>
                <select
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    className="bg-[#16161f] border border-white/5 rounded-xl px-3 py-2.5 text-sm text-gray-300 focus:outline-none"
                >
                    <option value="All">All Statuses</option>
                    <option value="Present">Present</option>
                    <option value="Registered">Registered</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-[#16161f] border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-white/5">
                            <th className="text-left px-6 py-4 text-gray-400 font-medium">#</th>
                            <th className="text-left px-6 py-4 text-gray-400 font-medium">Student</th>
                            <th className="text-left px-6 py-4 text-gray-400 font-medium">Registration ID</th>
                            <th className="text-left px-6 py-4 text-gray-400 font-medium">Event</th>
                            <th className="text-left px-6 py-4 text-gray-400 font-medium">Registered On</th>
                            <th className="text-left px-6 py-4 text-gray-400 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center py-16 text-gray-500">
                                    {participants.length === 0
                                        ? 'No registrations yet. Students will appear here after registering for events.'
                                        : 'No participants match your filters.'
                                    }
                                </td>
                            </tr>
                        ) : (
                            filtered.map((p, idx) => (
                                <tr key={p.id} className="border-b border-white/5 last:border-none hover:bg-white/3 transition-colors">
                                    <td className="px-6 py-4 text-gray-500">{idx + 1}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-violet-600/30 rounded-full flex items-center justify-center text-violet-300 font-bold text-xs">
                                                {(p.studentName).charAt(0)}
                                            </div>
                                            <span className="text-white font-medium">{p.studentName}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-400 font-mono text-xs">{p.registrationId}</td>
                                    <td className="px-6 py-4 text-gray-300">{p.eventTitle}</td>
                                    <td className="px-6 py-4 text-gray-400">{p.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                                            p.status === 'Present'
                                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                                                : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                                        }`}>
                                            {p.status === 'Present'
                                                ? <CheckCircle2 size={11} />
                                                : <Clock size={11} />
                                            }
                                            {p.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}