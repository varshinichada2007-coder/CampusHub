import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

export default function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        interests: []
    });

    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const interestsList = ["Technical", "Cultural", "Sports", "Workshops", "Music", "Robotics"];

    const toggleInterest = (interest) => {
        if (formData.interests.includes(interest)) {
            setFormData({
                ...formData,
                interests: formData.interests.filter(i => i !== interest)
            });
        } else {
            setFormData({
                ...formData,
                interests: [...formData.interests, interest]
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const userData = {
            id: Date.now().toString(),
            name: formData.name,
            email: formData.email,
            role: formData.role,
            avatar: 'https://i.pravatar.cc/150',
            interests: formData.interests
        };

        login(userData);

        if (formData.role === 'admin') {
            navigate('/admin/dashboard');
        } else {
            navigate('/student/dashboard');
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#16161f] border border-white/10 rounded-3xl w-full max-w-md p-10"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-400 to-cyan-400 rounded-2xl flex items-center justify-center text-3xl">
                        ✨
                    </div>
                    <h2 className="text-3xl text-white font-bold">Make it official.</h2>
                    <p className="text-gray-400 mt-2">Create your SmartCampus account.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">FULL NAME</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-black text-white border border-white/10 rounded-2xl px-5 py-4 focus:border-violet-500 outline-none"
                            placeholder="Alex Sharma"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">EMAIL</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-black text-white border border-white/10 rounded-2xl px-5 py-4 focus:border-violet-500 outline-none"
                            placeholder="alex@campus.edu"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">PASSWORD</label>
                        <input
                            type="password"
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="w-full bg-black text-white border border-white/10 rounded-2xl px-5 py-4 focus:border-violet-500 outline-none"
                            placeholder="••••••••"
                        />
                    </div>

                    {/* Role Selection */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-3">ROLE</label>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'student' })}
                                className={`flex-1 py-4 rounded-2xl font-medium transition ${formData.role === 'student' ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white' : 'bg-white/5'}`}
                            >
                                Student
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'admin' })}
                                className={`flex-1 py-4 rounded-2xl font-medium transition ${formData.role === 'admin' ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white' : 'bg-white/5'}`}
                            >
                                Club Admin
                            </button>
                        </div>
                    </div>

                    {/* Interests */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-3">INTERESTS</label>
                        <div className="flex flex-wrap gap-2">
                            {interestsList.map((interest) => (
                                <button
                                    key={interest}
                                    type="button"
                                    onClick={() => toggleInterest(interest)}
                                    className={`px-4 py-2 rounded-2xl text-sm transition ${formData.interests.includes(interest) ? 'bg-violet-600 text-white' : 'bg-white/5 hover:bg-white/10'}`}
                                >
                                    {interest}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-pink-500 to-orange-500 rounded-2xl font-semibold text-lg hover:scale-105 transition disabled:opacity-70"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-400">
                    Already a member?{' '}
                    <Link to="/login" className="text-violet-400 hover:underline">Sign in</Link>
                </p>
            </motion.div>
        </div>
    );
}