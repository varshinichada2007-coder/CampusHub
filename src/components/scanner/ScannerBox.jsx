import { useState } from 'react';

export default function ScannerBox({ onScanSuccess }) {
    const [manualId, setManualId] = useState('');

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (manualId.trim()) {
            onScanSuccess(manualId);
            setManualId('');
        }
    };

    return (
        <div className="bg-[#16161f] border border-white/10 rounded-3xl p-10">
            <div className="border-2 border-dashed border-white/30 rounded-3xl h-80 flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-6">📷</div>
                <h3 className="text-xl font-semibold mb-2">Camera Scanner</h3>
                <p className="text-gray-400">Point camera at QR code</p>
                <p className="text-sm text-gray-500 mt-8">(Camera simulation - Use Manual Entry below)</p>
            </div>

            {/* Manual Entry */}
            <form onSubmit={handleManualSubmit} className="mt-8">
                <label className="block text-sm text-gray-400 mb-3">Manual Registration ID</label>
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={manualId}
                        onChange={(e) => setManualId(e.target.value)}
                        placeholder="REG-XXXXXXXX"
                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-violet-500"
                    />
                    <button
                        type="submit"
                        className="px-8 bg-violet-600 hover:bg-violet-700 rounded-2xl font-medium"
                    >
                        Mark
                    </button>
                </div>
            </form>
        </div>
    );
}