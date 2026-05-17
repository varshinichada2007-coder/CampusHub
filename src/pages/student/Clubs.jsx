import { useState } from "react";
import { Users, Search } from "lucide-react";
import { useClubs } from "../../context/ClubContext";
import { useAuth } from "../../context/AuthContext";

const clubsData = [
    {
        id: 1,
        name: "Velocity Sports Club",
        category: "sports",
        members: 211,
        description: "From cricket to basketball, we bring the campus together through sports.",
        image: "https://images.unsplash.com/photo-1526976668912-118118d5a8d7?w=600",
        color: "text-violet-400"
    },
    {
        id: 2,
        name: "TechNova",
        category: "technical",
        members: 157,
        description: "The premier coding and technology club. We host hackathons, coding workshops, and tech talks.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
        color: "text-purple-400"
    },
    {
        id: 3,
        name: "Campus Social Club",
        category: "social",
        members: 134,
        description: "Making campus life fun! We organize social mixers, movie nights, and more.",
        image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600",
        color: "text-pink-400"
    },
    {
        id: 4,
        name: "Artistry Collective",
        category: "cultural",
        members: 89,
        description: "Express yourself through art, music, dance, and theater. We celebrate creativity.",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
        color: "text-rose-400"
    },
    {
        id: 5,
        name: "Debate Society",
        category: "academic",
        members: 75,
        description: "Sharpen your communication skills and participate in national debates.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
        color: "text-blue-400"
    },
    {
        id: 6,
        name: "Robotics Club",
        category: "technical",
        members: 112,
        description: "Build, program, and compete with robots in various competitions.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600",
        color: "text-indigo-400"
    }
];

const Clubs = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [activeFilter, setActiveFilter] = useState("All Clubs");
    
    const { requestJoinClub, hasRequested, hasJoined } = useClubs();
    const { user } = useAuth();

    const handleJoinRequest = (e, club) => {
        e.stopPropagation();
        requestJoinClub(club, user?.name || 'A student');
    };

    const filteredClubs = clubsData.filter(club => {
        const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeFilter === "All Clubs" || club.category.toLowerCase() === activeFilter.toLowerCase();
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white p-8">
            <div className="max-w-7xl mx-auto pt-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Campus Clubs</h1>
                    <p className="text-gray-400 text-lg">Find your tribe and get involved</p>
                </div>

                {/* Search */}
                <div className="relative max-w-2xl mx-auto mb-10">
                    <Search className="absolute left-5 top-4 text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search clubs..."
                        className="w-full bg-[#16161f]/50 border border-white/10 rounded-full py-3.5 pl-14 pr-6 focus:outline-none focus:border-violet-500 transition-colors placeholder-gray-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {["All Clubs", "Technical", "Cultural", "Sports", "Academic", "Social"].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                                activeFilter === filter
                                    ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                                    : "bg-transparent text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Clubs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredClubs.map((club) => {
                        const requested = hasRequested(club.id);
                        const joined = hasJoined(club.id);

                        return (
                            <div key={club.id} className="bg-[#16161f] border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-all group flex flex-col h-full relative cursor-pointer hover:-translate-y-1">
                                <div className="relative h-48 w-full">
                                    <img src={club.image} alt={club.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    {/* Overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#16161f] to-transparent"></div>
                                    
                                    {/* Overlapping badge */}
                                    <div className="absolute -bottom-6 left-6 w-12 h-12 bg-[#16161f] rounded-xl flex items-center justify-center font-bold text-xl shadow-lg border border-white/5 z-10">
                                        <span className={club.color}>{club.name.charAt(0)}</span>
                                    </div>
                                </div>

                                <div className="p-6 pt-10 flex-1 flex flex-col relative z-0 bg-[#16161f]">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className={`text-xl font-bold ${club.name === 'TechNova' ? club.color : 'text-white'}`}>{club.name}</h3>
                                        <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-300 font-bold border border-white/5 uppercase tracking-wider">
                                            {club.category}
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{club.description}</p>

                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                            <Users size={14} />
                                            <span>{club.members} members</span>
                                        </div>
                                        <button 
                                            onClick={(e) => handleJoinRequest(e, club)}
                                            disabled={requested || joined}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                                requested || joined
                                                    ? "bg-white/5 text-gray-500 cursor-not-allowed border border-white/5"
                                                    : "bg-violet-600/20 hover:bg-violet-600 text-violet-300 hover:text-white border border-violet-500/30"
                                            }`}
                                        >
                                            {joined ? "Joined" : requested ? "Requested" : "Join Club"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                
                {filteredClubs.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        No clubs found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Clubs;