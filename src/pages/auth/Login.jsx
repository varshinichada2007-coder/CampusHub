import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        passkey: '',
        role: 'student'
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate real authentication (you can connect to real backend later)
        setTimeout(() => {
            if (formData.email && formData.password) {
                if (formData.role === 'admin' && formData.passkey !== 'Admin@1234') {
                    setError("Invalid Admin Passkey");
                    setLoading(false);
                    return;
                }

                const userData = {
                    id: Date.now().toString(),
                    name: formData.email.split('@')[0].charAt(0).toUpperCase() + formData.email.split('@')[0].slice(1),
                    email: formData.email,
                    role: formData.role,
                    avatar: 'https://i.pravatar.cc/150?u=' + formData.email,
                };

                login(userData);

                // Real role-based redirect
                if (formData.role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/student/dashboard');
                }
            } else {
                setError("Please fill all fields");
            }
            setLoading(false);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#16161f] border border-white/10 rounded-3xl w-full max-w-md p-10"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-violet-500 to-pink-500 rounded-2xl flex items-center justify-center text-3xl">
                        🔑
                    </div>
                    <h2 className="text-3xl text-white font-bold">Welcome back</h2>
                    <p className="text-gray-400 mt-2">Sign in to continue to SmartCampus</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">EMAIL ADDRESS</label>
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
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full bg-black text-white border border-white/10 rounded-2xl px-5 py-4 focus:border-violet-500 outline-none"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-5 top-4 text-gray-400"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-3">LOGIN AS</label>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'student' })}
                                className={`flex-1 py-4 rounded-2xl font-medium transition ${formData.role === 'student' ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white' : 'bg-white/5'}`}
                            >
                                Student
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'admin' })}
                                className={`flex-1 py-4 rounded-2xl font-medium transition ${formData.role === 'admin' ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white' : 'bg-white/5'}`}
                            >
                                Admin
                            </button>
                        </div>
                    </div>

                    {/* Admin Passkey */}
                    {formData.role === 'admin' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                        >
                            <label className="block text-sm text-gray-400 mb-2">ADMIN PASSKEY</label>
                            <input
                                type="password"
                                required
                                value={formData.passkey}
                                onChange={(e) => setFormData({ ...formData, passkey: e.target.value })}
                                className="w-full bg-black text-white border border-white/10 rounded-2xl px-5 py-4 focus:border-violet-500 outline-none"
                                placeholder="Enter Admin Passkey"
                            />
                        </motion.div>
                    )}

                    {error && <p className="text-red-500 text-center text-sm">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-pink-500 to-violet-600 rounded-2xl font-semibold text-lg hover:scale-105 transition disabled:opacity-70"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-400">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-violet-400 hover:underline">Create one free</Link>
                </p>
            </motion.div>
        </div>
    );
}