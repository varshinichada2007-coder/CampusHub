import { useAuth } from '../../context/AuthContext';
import { generateResume } from '../../utils/pdfHelpers';

export default function ResumeBuilder() {
    const { user } = useAuth();

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Resume Builder</h1>

            <div className="bg-[#16161f] border border-white/10 rounded-3xl p-10 text-center">
                <div className="text-6xl mb-6">📄</div>
                <h2 className="text-2xl font-semibold mb-4">Campus Activity Resume</h2>
                <p className="text-gray-400 mb-8">Generate a professional resume with your event participation</p>

                <button
                    onClick={() => generateResume(user)}
                    className="px-10 py-5 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl text-xl font-semibold hover:scale-105 transition"
                >
                    Download My Resume (PDF)
                </button>
            </div>
        </div>
    );
}