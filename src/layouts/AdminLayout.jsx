import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminNavbar from '../components/common/AdminNavbar';
import AdminSidebar from '../components/common/AdminSidebar';
import ParticleBackground from '../components/common/ParticleBackground';

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden relative">
            {/* Background elements */}
            <ParticleBackground />
            <div className="fixed top-[-10%] left-[-10%] w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

            {/* Sidebar */}
            <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

            {/* Content Area */}
            <div className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-16'}`}>
                {/* Navbar */}
                <AdminNavbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                {/* Main Content */}
                <main className="p-6 lg:p-8 relative z-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}