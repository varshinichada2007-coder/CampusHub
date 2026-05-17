import { Users, Calendar, BookOpen, Award, UserCheck } from "lucide-react";

const StatCard = ({
    title,
    value,
    icon: Icon,
    color = "blue"
}) => {
    // Fallback icons in case none is passed
    const iconMap = {
        users: Users,
        calendar: Calendar,
        book: BookOpen,
        award: Award,
        attendance: UserCheck,
    };

    const IconComponent = Icon || iconMap[title?.toLowerCase()] || Users;

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-gray-500 text-sm font-medium">{title}</p>
                    <p className="text-4xl font-bold text-gray-800 mt-3">{value}</p>
                </div>

                <div className={`p-4 rounded-2xl bg-${color}-100 text-${color}-600`}>
                    <IconComponent size={32} strokeWidth={2} />
                </div>
            </div>
        </div>
    );
};

export default StatCard;