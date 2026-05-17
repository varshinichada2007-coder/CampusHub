import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react"; // You can remove icons if not using lucide

const NotFound = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full text-center">
                {/* 404 Illustration */}
                <div className="mb-8">
                    <h1 className="text-[120px] font-bold text-gray-200 leading-none">404</h1>
                </div>

                <h2 className="text-3xl font-semibold text-gray-800 mb-3">
                    Page Not Found
                </h2>

                <p className="text-gray-600 mb-8">
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
                    >
                        <Home size={20} />
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-all"
                    >
                        <ArrowLeft size={20} />
                        Go Back
                    </button>
                </div>

                <p className="text-xs text-gray-500 mt-10">
                    Smart Campus Management System
                </p>
            </div>
        </div>
    );
};

export default NotFound;