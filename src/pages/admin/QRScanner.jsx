import { useState } from 'react';
import { Scan, Focus } from 'lucide-react';
import { useAttendance } from '../../context/AttendanceContext';
import { useNotifications } from '../../context/NotificationContext';

export default function QRScanner() {
    const { markAttendance } = useAttendance();
    const { addAdminNotification } = useNotifications();
    const [manualId, setManualId] = useState("");
    const [statusMessage, setStatusMessage] = useState(null);

    const handleMark = () => {
        if (!manualId.trim()) return;

        const result = markAttendance(manualId.trim());
        if (result.success) {
            setStatusMessage({ type: 'success', text: `✅ Attendance Marked for ${manualId.trim()}` });
            addAdminNotification(`Attendance marked for registration ${manualId.trim()}`);
            setManualId("");
        } else {
            setStatusMessage({ type: 'error', text: `❌ ${result.message}` });
        }

        setTimeout(() => setStatusMessage(null), 5000);
    };

    const handleCameraScan = () => {
        setStatusMessage({ type: 'error', text: 'Camera access not available in this demo.' });
        setTimeout(() => setStatusMessage(null), 3000);
    };

    return (
        <div className="max-w-3xl mx-auto py-8">
            <div className="flex items-center gap-3 mb-3">
                <Focus className="text-violet-400" size={32} />
                <h1 className="text-3xl font-bold text-white">QR Scanner</h1>
            </div>
            <p className="text-gray-400 mb-8">Scan student QR codes to mark attendance</p>

            <div className="space-y-6">
                {/* Camera Scan Box */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6">
                    <h3 className="text-white font-semibold mb-4">Camera Scan</h3>
                    <div
                        onClick={handleCameraScan}
                        className="border-2 border-dashed border-violet-500/30 rounded-2xl h-48 flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 hover:border-violet-500/50 transition-all"
                    >
                        <Scan size={32} className="text-violet-400 mb-2" />
                        <span className="text-violet-300 font-medium">Start Camera Scan</span>
                    </div>
                </div>

                {/* Manual Entry Box */}
                <div className="bg-[#16161f] border border-white/5 rounded-2xl p-6">
                    <h3 className="text-white font-semibold mb-4">Manual Entry</h3>
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Registration ID (e.g. REG-XXXXXX)"
                            value={manualId}
                            onChange={(e) => setManualId(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleMark()}
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                        />
                        <button
                            onClick={handleMark}
                            className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 rounded-xl font-medium transition-colors"
                        >
                            Mark
                        </button>
                    </div>
                </div>

                {/* Status Message */}
                {statusMessage && (
                    <div className={`p-4 rounded-xl text-center font-medium ${statusMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                        {statusMessage.text}
                    </div>
                )}
            </div>
        </div>
    );
}