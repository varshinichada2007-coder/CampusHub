import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, Award, Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function StudentDashboard() {
    const { user } = useAuth();
    const canvasRef = useRef(null);

    // Particle Background
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = Math.max(window.innerHeight, document.documentElement.scrollHeight);
        };
        resize();
        window.addEventListener('resize', resize);

        let particles = [];
        for (let i = 0; i < 90; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2.5 + 0.5,
                speedX: Math.random() * 0.6 - 0.3,
                speedY: Math.random() * 0.6 - 0.3,
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

                ctx.fillStyle = 'rgba(167, 139, 250, 0.9)';
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = p.x - particles[j].x;
                    const dy = p.y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 130) {
                        ctx.strokeStyle = `rgba(167, 139, 250, ${1 - dist / 130})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        };
        animate();

        return () => window.removeEventListener('resize', resize);
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

            <div className="relative z-10 max-w-[1480px] mx-auto px-6 md:px-10 lg:px-12 pt-12 md:pt-16">

                {/* Hero Section */}
                <div className="bg-gradient-to-br from-violet-950 via-purple-900 to-[#1a0033] rounded-3xl p-10 md:p-16 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <p className="text-violet-300 text-sm font-medium">YOUR CAMPUS, ONE PLATFORM ✨</p>

                            <h1 className="text-white text-6xl md:text-7xl font-bold leading-none">
                                Discover.<br />
                                Connect.<br />
                                <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-white bg-clip-text text-transparent">Thrive.</span>
                            </h1>

                            <p className="text-gray-200 text-xl max-w-lg">
                                The all-in-one hub for college events, clubs, and campus life.
                                Never miss out on what matters.
                            </p>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <Link to="/student/events" className="px-8 py-4 bg-violet-600 hover:bg-violet-700 rounded-2xl font-semibold text-white transition-all">Explore Events →</Link>
                                <Link to="/student/clubs" className="px-8 py-4 border border-white/30 hover:bg-white/10 rounded-2xl font-semibold text-white transition-all">Browse Clubs</Link>
                            </div>
                        </div>

                        <div className="relative hidden lg:block">
                            <motion.div animate={{ y: [0, -25, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute -top-8 -right-6 w-96 rounded-3xl overflow-hidden shadow-2xl z-10 border border-white/10">
                                <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900" alt="Festival" className="w-full" />
                            </motion.div>
                            <motion.div animate={{ y: [0, 30, 0] }} transition={{ duration: 7, repeat: Infinity }} className="relative z-20">
                                <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900" alt="Laptop" className="rounded-3xl shadow-2xl border border-white/10" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    {[
                        { number: "50+", label: "Events" },
                        { number: "25+", label: "Clubs" },
                        { number: "2K+", label: "Students" }
                    ].map((stat, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-[#16161f] border border-white/10 rounded-3xl p-10 text-center">
                            <h3 className="text-white text-6xl font-bold">{stat.number}</h3>
                            <p className="text-gray-400 mt-3">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Why Students Love CampusHub */}
                <div className="mt-20">
                    <h2 className="text-white text-3xl font-bold mb-10 text-center">Why Students Love CampusHub</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Calendar, title: "Smart Events", desc: "Discover events tailored to your interests with intelligent recommendations" },
                            { icon: Users, title: "Vibrant Clubs", desc: "Join clubs, connect with peers, and build lasting relationships" },
                            { icon: Award, title: "Earn Rewards", desc: "Climb the leaderboard and earn certificates for your participation" },
                            { icon: Zap, title: "Instant Updates", desc: "Real-time notifications keep you in the loop with everything happening on campus" }
                        ].map((feature, i) => (
                            <motion.div key={i} whileHover={{ scale: 1.03 }} className="bg-[#16161f] border border-white/10 rounded-3xl p-8 hover:border-violet-500/30 transition">
                                <feature.icon className="text-violet-400 mb-6" size={42} />
                                <h3 className="text-white text-xl font-semibold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Popular Clubs */}
                <div className="mt-20">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-white text-3xl font-bold">Popular Clubs</h2>
                        <Link to="/student/clubs" className="text-violet-400 hover:underline">View All Clubs →</Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: "Velocity Sports Club", category: "Sports", members: "212", img: "https://images.unsplash.com/photo-1526976668912-118118d5a8d7" },
                            { name: "TechNova", category: "Technical", members: "157", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97" },
                            { name: "Campus Social Club", category: "Social", members: "134", img: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205" },
                            { name: "Artistry Collective", category: "Cultural", members: "89", img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f" }
                        ].map((club, i) => (
                            <Link key={i} to="/student/clubs" className="block group">
                                <div className="bg-[#16161f] border border-white/10 rounded-3xl overflow-hidden hover:border-violet-500/50 transition-all hover:-translate-y-1">
                                    <img src={club.img} alt={club.name} className="w-full h-48 object-cover" />
                                    <div className="p-6">
                                        <h3 className="text-white font-semibold text-lg mb-1">{club.name}</h3>
                                        <p className="text-xs uppercase text-gray-500 mb-3">{club.category}</p>
                                        <p className="text-violet-400">{club.members} members</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}