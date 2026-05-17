import { Trophy, Award, Medal, Star, ChevronUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Leaderboard = () => {
    const { user } = useAuth();

    // Mock data for the leaderboard
    const leaderboardData = [
        { id: 1, rank: 1, name: "Alex Johnson", department: "Computer Science", points: 2450, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150" },
        { id: 2, rank: 2, name: "Sarah Chen", department: "Engineering", points: 2120, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
        { id: 3, rank: 3, name: "Michael Patel", department: "Business", points: 1980, avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150" },
        { id: 4, rank: 4, name: "Emily Davis", department: "Arts", points: 1750, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
        { id: 5, rank: 5, name: "Varshini", department: "Computer Science", points: 1640, avatar: null, isCurrentUser: true },
        { id: 6, rank: 6, name: "David Kim", department: "Engineering", points: 1520, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
        { id: 7, rank: 7, name: "Jessica Taylor", department: "Design", points: 1490, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" },
        { id: 8, rank: 8, name: "James Wilson", department: "Science", points: 1350, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" },
    ];

    const topThree = leaderboardData.slice(0, 3);
    const restOfList = leaderboardData.slice(3);
    const currentUserRank = leaderboardData.find(u => u.isCurrentUser);

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white p-6 md:p-8 relative pb-32">
            <div className="max-w-5xl mx-auto pt-8">
                
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-yellow-500/10 mb-6 border border-yellow-500/20">
                        <Trophy className="text-yellow-500" size={32} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Campus Leaderboard</h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Top students based on event participation, club activities, and academic achievements.
                    </p>
                </div>

                {/* Podium Section for Top 3 */}
                <div className="flex flex-col md:flex-row items-end justify-center gap-4 md:gap-6 mb-16 px-4 h-auto md:h-80">
                    
                    {/* Rank 2 - Silver */}
                    <div className="order-2 md:order-1 flex flex-col items-center w-full md:w-1/3 mt-8 md:mt-0">
                        <div className="relative mb-4">
                            <img src={topThree[1].avatar} alt={topThree[1].name} className="w-24 h-24 rounded-full object-cover border-4 border-gray-300 shadow-[0_0_20px_rgba(209,213,219,0.3)] z-10 relative" />
                            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-gray-300 text-gray-900 w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-[#0a0a0f] z-20">2</div>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{topThree[1].name}</h3>
                        <p className="text-gray-400 text-xs mb-3">{topThree[1].department}</p>
                        <div className="w-full bg-gradient-to-t from-gray-400/20 to-gray-300/10 rounded-t-3xl border-t border-gray-400/30 p-4 md:h-32 flex flex-col items-center justify-center">
                            <span className="text-gray-300 font-bold text-xl">{topThree[1].points}</span>
                            <span className="text-gray-500 text-xs uppercase tracking-wider">PTS</span>
                        </div>
                    </div>

                    {/* Rank 1 - Gold */}
                    <div className="order-1 md:order-2 flex flex-col items-center w-full md:w-1/3 z-10">
                        <div className="relative mb-4">
                            {/* Crown Icon */}
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-yellow-400">
                                <Award size={32} />
                            </div>
                            <img src={topThree[0].avatar} alt={topThree[0].name} className="w-32 h-32 rounded-full object-cover border-4 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.4)] z-10 relative" />
                            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg border-4 border-[#0a0a0f] z-20">1</div>
                        </div>
                        <h3 className="font-bold text-xl mb-1 text-yellow-100">{topThree[0].name}</h3>
                        <p className="text-yellow-400/70 text-xs mb-4">{topThree[0].department}</p>
                        <div className="w-full bg-gradient-to-t from-yellow-500/30 to-yellow-400/10 rounded-t-3xl border-t border-yellow-400/50 p-6 md:h-40 flex flex-col items-center justify-center shadow-[0_-10px_30px_rgba(250,204,21,0.1)]">
                            <span className="text-yellow-400 font-bold text-3xl">{topThree[0].points}</span>
                            <span className="text-yellow-500/70 text-xs uppercase tracking-wider font-bold">PTS</span>
                        </div>
                    </div>

                    {/* Rank 3 - Bronze */}
                    <div className="order-3 md:order-3 flex flex-col items-center w-full md:w-1/3 mt-8 md:mt-0">
                        <div className="relative mb-4">
                            <img src={topThree[2].avatar} alt={topThree[2].name} className="w-20 h-20 rounded-full object-cover border-4 border-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.3)] z-10 relative" />
                            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-orange-400 text-orange-950 w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-[#0a0a0f] z-20">3</div>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{topThree[2].name}</h3>
                        <p className="text-gray-400 text-xs mb-3">{topThree[2].department}</p>
                        <div className="w-full bg-gradient-to-t from-orange-500/20 to-orange-400/10 rounded-t-3xl border-t border-orange-400/30 p-4 md:h-24 flex flex-col items-center justify-center">
                            <span className="text-orange-300 font-bold text-xl">{topThree[2].points}</span>
                            <span className="text-orange-500/70 text-xs uppercase tracking-wider">PTS</span>
                        </div>
                    </div>

                </div>

                {/* List Section for Ranks 4+ */}
                <div className="bg-[#16161f] rounded-3xl border border-white/5 overflow-hidden">
                    {restOfList.map((student, index) => (
                        <div 
                            key={student.id} 
                            className={`flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors ${student.isCurrentUser ? 'bg-violet-600/10 border-l-4 border-l-violet-500' : ''}`}
                        >
                            <div className="flex items-center gap-4 md:gap-6">
                                <span className="text-gray-500 font-bold w-6 text-center">{student.rank}</span>
                                
                                {student.avatar ? (
                                    <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover" />
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold text-lg">
                                        {student.name.charAt(0)}
                                    </div>
                                )}
                                
                                <div>
                                    <h4 className="font-semibold text-white flex items-center gap-2">
                                        {student.name}
                                        {student.isCurrentUser && <span className="bg-violet-600 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">You</span>}
                                    </h4>
                                    <p className="text-xs text-gray-500">{student.department}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-2 bg-[#0a0a0f] px-4 py-2 rounded-xl border border-white/5">
                                <Star className="text-violet-400" size={14} />
                                <span className="font-bold text-white">{student.points}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Current User Sticky Banner */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#16161f]/90 backdrop-blur-xl border-t border-white/10 p-4 md:p-6 z-50 shadow-[0_-20px_40px_rgba(0,0,0,0.5)]">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                            {currentUserRank?.rank || 5}
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs mb-0.5">Your Current Rank</p>
                            <h4 className="text-white font-bold flex items-center gap-2">
                                Keep going! You're in the top 10%
                                <ChevronUp className="text-emerald-400" size={16} />
                            </h4>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-400 text-xs mb-0.5">Total Points</p>
                        <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
                            {currentUserRank?.points || 1640} <span className="text-sm text-gray-500 font-normal">pts</span>
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Leaderboard;
