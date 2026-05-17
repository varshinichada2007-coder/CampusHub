import { useState } from 'react';
import { Mail, Phone, Book, Edit, Save, X, Trash2, Plus } from 'lucide-react';

const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);
    
    // Initial profile data
    const [profile, setProfile] = useState({
        name: "Alex Johnson",
        department: "Computer Science",
        year: "3rd Year",
        role: "Student",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
        stats: {
            registered: 2,
            attended: 0,
            clubs: 2,
            skills: 3
        },
        personalInfo: {
            email: "student@campus.edu",
            phone: "+1-555-0101",
            bio: "Computer Science student passionate about AI and technology."
        },
        skills: ["Python", "Machine Learning", "Web Development"],
        clubs: ["TechNova Club", "AI Research Club"]
    });

    // Temporary state for editing
    const [editData, setEditData] = useState(null);
    const [newSkill, setNewSkill] = useState("");
    const [newClub, setNewClub] = useState("");

    const startEditing = () => {
        setEditData({ ...profile, skills: [...profile.skills], clubs: [...profile.clubs] });
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setEditData(null);
        setNewSkill("");
        setNewClub("");
    };

    const saveProfile = () => {
        setProfile(editData);
        setIsEditing(false);
        setEditData(null);
    };

    const handleAddSkill = () => {
        if (newSkill.trim() && !editData.skills.includes(newSkill.trim())) {
            setEditData({ ...editData, skills: [...editData.skills, newSkill.trim()] });
            setNewSkill("");
        }
    };

    const handleRemoveSkill = (skillToRemove) => {
        setEditData({ ...editData, skills: editData.skills.filter(s => s !== skillToRemove) });
    };

    const handleAddClub = () => {
        if (newClub.trim() && !editData.clubs.includes(newClub.trim())) {
            setEditData({ ...editData, clubs: [...editData.clubs, newClub.trim()] });
            setNewClub("");
        }
    };

    const handleRemoveClub = (clubToRemove) => {
        setEditData({ ...editData, clubs: editData.clubs.filter(c => c !== clubToRemove) });
    };

    const currentData = isEditing ? editData : profile;

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white p-6 md:p-8">
            <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Hero Section */}
                <div className="bg-gradient-to-br from-[#1a1130] to-[#120b22] rounded-3xl p-6 md:p-8 border border-white/5 relative shadow-2xl">
                    
                    {/* Action Buttons */}
                    <div className="absolute top-6 right-6 flex gap-2">
                        {isEditing ? (
                            <>
                                <button 
                                    onClick={saveProfile}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2"
                                >
                                    <Save size={16} /> Save
                                </button>
                                <button 
                                    onClick={cancelEditing}
                                    className="bg-white/10 hover:bg-white/20 text-white w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </>
                        ) : (
                            <button 
                                onClick={startEditing}
                                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2"
                            >
                                <Edit size={16} /> Edit
                            </button>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                        <img 
                            src={currentData.avatar} 
                            alt={currentData.name} 
                            className="w-24 h-24 md:w-32 md:h-32 rounded-3xl object-cover border-4 border-violet-500/30" 
                        />
                        <div className="text-center md:text-left mt-2 md:mt-4">
                            <h1 className="text-3xl font-bold mb-1">{currentData.name}</h1>
                            <p className="text-gray-300 text-sm mb-1">{currentData.department} • {currentData.year}</p>
                            <p className="text-violet-400 text-xs font-medium">{currentData.role}</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                        <div className="bg-[#16161f]/50 rounded-2xl p-4 border border-white/5 text-center hover:bg-white/5 transition">
                            <div className="text-gray-400 mb-1 flex justify-center"><Book size={20} /></div>
                            <div className="font-bold text-2xl">{currentData.stats.registered}</div>
                            <div className="text-xs text-gray-500 mt-1">Registered</div>
                        </div>
                        <div className="bg-[#16161f]/50 rounded-2xl p-4 border border-white/5 text-center hover:bg-white/5 transition">
                            <div className="text-emerald-400 mb-1 flex justify-center"><Book size={20} /></div>
                            <div className="font-bold text-2xl">{currentData.stats.attended}</div>
                            <div className="text-xs text-gray-500 mt-1">Attended</div>
                        </div>
                        <div className="bg-[#16161f]/50 rounded-2xl p-4 border border-white/5 text-center hover:bg-white/5 transition">
                            <div className="text-purple-400 mb-1 flex justify-center"><Book size={20} /></div>
                            <div className="font-bold text-2xl">{isEditing ? editData.clubs.length : currentData.stats.clubs}</div>
                            <div className="text-xs text-gray-500 mt-1">Clubs</div>
                        </div>
                        <div className="bg-[#16161f]/50 rounded-2xl p-4 border border-white/5 text-center hover:bg-white/5 transition">
                            <div className="text-blue-400 mb-1 flex justify-center"><Book size={20} /></div>
                            <div className="font-bold text-2xl">{isEditing ? editData.skills.length : currentData.stats.skills}</div>
                            <div className="text-xs text-gray-500 mt-1">Skills</div>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Left Column - Personal Info */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-[#16161f] rounded-3xl p-6 border border-white/5">
                            <h2 className="text-lg font-bold mb-6">Personal Info</h2>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs text-gray-500 block mb-1">Email</label>
                                    <div className="flex items-center gap-2 text-sm text-gray-300">
                                        <Mail size={14} className="text-gray-500" />
                                        {currentData.personalInfo.email}
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="text-xs text-gray-500 block mb-1">Phone</label>
                                    {isEditing ? (
                                        <div className="flex items-center gap-2">
                                            <Phone size={14} className="text-gray-500" />
                                            <input 
                                                type="text" 
                                                value={editData.personalInfo.phone}
                                                onChange={(e) => setEditData({...editData, personalInfo: {...editData.personalInfo, phone: e.target.value}})}
                                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full focus:outline-none focus:border-violet-500 text-white"
                                            />
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 text-sm text-gray-300">
                                            <Phone size={14} className="text-gray-500" />
                                            {currentData.personalInfo.phone}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="text-xs text-gray-500 block mb-1">Department</label>
                                    <div className="flex items-center gap-2 text-sm text-gray-300">
                                        <Book size={14} className="text-gray-500" />
                                        {currentData.department}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-gray-500 block mb-1">Bio</label>
                                    {isEditing ? (
                                        <textarea 
                                            value={editData.personalInfo.bio}
                                            onChange={(e) => setEditData({...editData, personalInfo: {...editData.personalInfo, bio: e.target.value}})}
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm w-full h-24 focus:outline-none focus:border-violet-500 text-white resize-none"
                                        />
                                    ) : (
                                        <p className="text-sm text-gray-300 leading-relaxed">
                                            {currentData.personalInfo.bio}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Skills & Clubs */}
                    <div className="md:col-span-2 space-y-6">
                        
                        {/* Skills Section */}
                        <div className="bg-[#16161f] rounded-3xl p-6 border border-white/5">
                            <h2 className="text-lg font-bold mb-6">Skills</h2>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {currentData.skills.map((skill, index) => (
                                    <span key={index} className="bg-blue-500/10 text-blue-300 border border-blue-500/20 px-3 py-1.5 rounded-full text-sm flex items-center gap-2">
                                        {skill}
                                        {isEditing && (
                                            <button onClick={() => handleRemoveSkill(skill)} className="hover:text-white transition">
                                                <X size={14} />
                                            </button>
                                        )}
                                    </span>
                                ))}
                                {currentData.skills.length === 0 && !isEditing && (
                                    <p className="text-sm text-gray-500">No skills added yet.</p>
                                )}
                            </div>

                            {isEditing && (
                                <div className="flex items-center gap-2 mt-4">
                                    <input 
                                        type="text" 
                                        placeholder="Add skill..."
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm flex-1 focus:outline-none focus:border-violet-500 text-white"
                                    />
                                    <button 
                                        onClick={handleAddSkill}
                                        className="bg-violet-600 hover:bg-violet-500 text-white w-9 h-9 rounded-xl flex items-center justify-center transition-colors shrink-0"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Clubs Section */}
                        <div className="bg-[#16161f] rounded-3xl p-6 border border-white/5">
                            <h2 className="text-lg font-bold mb-6">Club Memberships</h2>
                            <div className="space-y-3">
                                {currentData.clubs.map((club, index) => (
                                    <div key={index} className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-violet-400"></div>
                                            <span className="text-sm font-medium text-gray-200">{club}</span>
                                        </div>
                                        {isEditing && (
                                            <button onClick={() => handleRemoveClub(club)} className="text-gray-500 hover:text-red-400 transition">
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                                {currentData.clubs.length === 0 && !isEditing && (
                                    <p className="text-sm text-gray-500">No club memberships yet.</p>
                                )}
                            </div>

                            {isEditing && (
                                <div className="flex items-center gap-2 mt-4">
                                    <input 
                                        type="text" 
                                        placeholder="Add club..."
                                        value={newClub}
                                        onChange={(e) => setNewClub(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddClub()}
                                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm flex-1 focus:outline-none focus:border-violet-500 text-white"
                                    />
                                    <button 
                                        onClick={handleAddClub}
                                        className="bg-violet-600 hover:bg-violet-500 text-white w-9 h-9 rounded-xl flex items-center justify-center transition-colors shrink-0"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;