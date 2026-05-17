export default function EventFilter({ filter, setFilter, search, setSearch }) {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input
                type="text"
                placeholder="Search events, clubs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-[#16161f] border border-white/10 rounded-2xl px-6 py-4 focus:border-violet-500 outline-none"
            />

            <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-[#16161f] border border-white/10 rounded-2xl px-6 py-4"
            >
                <option value="all">All Events</option>
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
            </select>
        </div>
    );
}