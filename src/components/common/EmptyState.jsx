import { FolderOpen } from 'lucide-react';

export default function EmptyState({ title = "No Data Found", message = "We couldn't find anything here." }) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-6">
                <FolderOpen size={48} className="text-gray-500" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-400 max-w-sm">{message}</p>
        </div>
    );
}