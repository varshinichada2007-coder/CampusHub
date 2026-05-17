import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import ParticleBackground from '../components/common/ParticleBackground';

export default function StudentLayout() {
    return (
        <div className="min-h-screen bg-[#0a0a0f] overflow-x-hidden relative">
            {/* Background elements */}
            <ParticleBackground />
            <div className="fixed top-[-10%] left-[-10%] w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

            {/* Top Navbar */}
            <Navbar />

            {/* Main Content with Proper Spacing */}
            <main className="pt-6 pb-12 relative z-10">
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-10 text-white">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}