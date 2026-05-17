import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function LandingPage() {
    const trendingEvents = [
        { title: "Echoes - Annual Music Fest", category: "Cultural", date: "16 MAY", venue: "Main Amphitheatre", time: "02:18 PM", seats: "481/1000", image: "🎵", color: "from-pink-500 to-purple-600" },
        { title: "Inter-College Football Cup", category: "Sports", date: "10 MAY", venue: "Sports Complex Field 1", time: "02:18 PM", seats: "228/500", image: "⚽", color: "from-emerald-500 to-cyan-600" },
        { title: "HackVerse 2026", category: "Technical", date: "06 MAY", venue: "Innovation Hall, Block A", time: "02:18 PM", seats: "142/250", image: "💻", color: "from-violet-500 to-indigo-600" },
        { title: "Robotics Showdown", category: "Technical", date: "21 MAY", venue: "Engineering Quad", time: "02:18 PM", seats: "95/300", image: "🤖", color: "from-amber-500 to-orange-600" },
        { title: "AI Workshop: From Zero to Hero", category: "Workshops", date: "01 MAY", venue: "Lab 2.3", time: "02:18 PM", seats: "67/88", image: "🧠", color: "from-blue-500 to-cyan-600" },
        { title: "Theatre Night: Midsummer Reimagined", category: "Cultural", date: "26 MAY", venue: "Black Box Theatre", time: "02:18 PM", seats: "56/200", image: "🎭", color: "from-purple-500 to-pink-600" }
    ];

    const features = [
        { icon: "⚡", title: "Smart Recommendations", desc: "Events tailored to your interests, history and what's trending on campus." },
        { icon: "📱", title: "QR Check-in", desc: "Generate a unique QR code on registration. Scan in. Earn XP. Done." },
        { icon: "🏆", title: "Gamified XP & Badges", desc: "Climb the leaderboard. Unlock 'Tech Explorer', 'Active Member' and more." },
        { icon: "📜", title: "Certificates & Resume Bullets", desc: "Auto-generated participation certificates. Resume-ready prose included." },
        { icon: "👥", title: "Clubs & Communities", desc: "Join clubs, post announcements, manage members all in one place." },
        { icon: "📊", title: "Real-time Analytics", desc: "Admins see registrations, popular events and trends visualised in seconds." },
    ];

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden relative">
            {/* Background Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-gradient-to-br from-pink-500 via-purple-600 to-violet-600 rounded-full blur-[140px] opacity-40 animate-pulse"></div>
                <div className="absolute -bottom-60 -right-40 w-[800px] h-[800px] bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 rounded-full blur-[140px] opacity-30 animate-pulse delay-700"></div>
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-violet-600 rounded-2xl flex items-center justify-center font-bold text-xl">S</div>
                        <h1 className="text-2xl font-bold">SmartCampus</h1>
                    </div>

                    <div className="flex items-center gap-5">
                        <Link to="/login" className="px-6 py-2.5 text-sm font-medium hover:bg-white/10 rounded-2xl transition">Sign In</Link>
                        <Link to="/signup" className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-violet-600 font-semibold rounded-2xl hover:scale-105 transition">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-20 px-6 relative z-10 text-center">
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                    <div className="inline-flex items-center gap-2 bg-white/10 px-5 py-2 rounded-full mb-6">
                        <span className="text-green-400">●</span> LIVE ON CAMPUS / SPRING '26
                    </div>
                    <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
                        Where the <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">campus lives.</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Discover events. Join clubs. Earn XP. Build your collegiate story — all in one beautifully chaotic, gamified hub.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/signup" className="px-10 py-4 bg-gradient-to-r from-pink-500 to-violet-600 text-lg font-semibold rounded-3xl hover:scale-105 transition">Explore Events →</Link>
                        <Link to="/signup" className="px-10 py-4 border border-white/30 text-lg font-semibold rounded-3xl hover:bg-white/10 transition">Create Account</Link>
                    </div>
                </motion.div>
            </section>

            {/* Stats */}
            <div className="max-w-5xl mx-auto px-6 pb-20 grid grid-cols-3 gap-8 text-center">
                {["120+ Events Live", "2.4k Students", "38 Clubs"].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">{stat.split(" ")[0]}</h3>
                        <p className="text-gray-400 mt-2">{stat.split(" ").slice(1).join(" ")}</p>
                    </motion.div>
                ))}
            </div>

            {/* Trending Events */}
            <section className="max-w-7xl mx-auto px-6 pb-20">
                <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">Trending on campus <span className="text-orange-500">🔥</span></h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {trendingEvents.map((event, i) => (
                        <motion.div key={i} whileHover={{ y: -10 }} className="bg-[#16161f] border border-white/10 rounded-3xl overflow-hidden group">
                            <div className={`h-52 bg-gradient-to-br ${event.color} flex items-center justify-center text-7xl relative`}>
                                {event.image}
                                <div className="absolute top-4 right-4 bg-black/70 text-xs px-3 py-1 rounded-full">Trending</div>
                            </div>
                            <div className="p-6">
                                <div className="text-xs uppercase text-gray-400 mb-1">{event.category}</div>
                                <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                                <p className="text-sm text-gray-400">{event.venue} • {event.time}</p>
                                <p className="text-xs text-gray-500 mt-4">{event.seats} registered</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features Section - "An OS for college life" */}
            <section className="max-w-7xl mx-auto px-6 py-20 bg-zinc-950">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold">An OS for college life.</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.03 }}
                            className="bg-[#16161f] border border-white/10 rounded-3xl p-8 hover:border-violet-500/30 transition-all"
                        >
                            <div className="text-5xl mb-6">{f.icon}</div>
                            <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black border-t border-white/10 py-12">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-violet-600 rounded-2xl flex items-center justify-center font-bold">S</div>
                        <h2 className="text-2xl font-bold">SmartCampus</h2>
                    </div>
                    <p className="text-gray-400">Making campus life easier, exciting, and unforgettable.</p>
                    <p className="text-sm text-gray-500 mt-8">© 2026 SmartCampus. Built for students, by students.</p>
                </div>
            </footer>
        </div>
    );
}