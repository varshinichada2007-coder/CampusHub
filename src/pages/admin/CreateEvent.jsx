import { useState } from "react";
import { ArrowLeft, Calendar as CalendarIcon, Clock, Users, Image } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useEvents } from "../../context/EventContext";

const CreateEvent = () => {
    const navigate = useNavigate();
    const { addEvent } = useEvents();

    const [formData, setFormData] = useState({
        title: "",
        category: "Technical",
        status: "Upcoming",
        club: "TechNova Club",
        date: "",
        startTime: "",
        endTime: "",
        location: "",
        capacity: "",
        image: "",
        description: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Format the time as expected "10:00 AM - 05:00 PM"
        let timeString = "";
        if (formData.startTime && formData.endTime) {
             const formatTime = (time24) => {
                 let [hours, minutes] = time24.split(':');
                 hours = parseInt(hours, 10);
                 const ampm = hours >= 12 ? 'PM' : 'AM';
                 hours = hours % 12 || 12;
                 return `${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`;
             };
             timeString = `${formatTime(formData.startTime)} - ${formatTime(formData.endTime)}`;
        }

        // Map form data to what EventContext expects
        const newEvent = {
            title: formData.title,
            category: formData.category,
            club: formData.club,
            date: formData.date, // might need reformatting
            time: timeString || "TBD",
            location: formData.location,
            capacity: parseInt(formData.capacity) || 100,
            image: formData.image,
            description: formData.description,
            status: formData.status
        };

        addEvent(newEvent);
        navigate("/admin/manage-events");
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white p-8">
            <div className="max-w-4xl mx-auto">
                <Link to="/admin/manage-events" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8">
                    <ArrowLeft size={20} /> Back to Events
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#16161f] border border-white/10 rounded-3xl p-10"
                >
                    <h1 className="text-4xl font-bold mb-2">Create New Event</h1>
                    <p className="text-gray-400 mb-10">Fill in the details for the new campus event</p>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Event Title */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Event Title <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. AI Summit 2026"
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-violet-500"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Category */}
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Category</label>
                                <select name="category" value={formData.category} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-violet-500">
                                    <option value="technical">Technical</option>
                                    <option value="cultural">Cultural</option>
                                    <option value="photography">Photography</option>
                                    <option value="sports">Sports</option>
                                    <option value="workshop">Workshop</option>
                                </select>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Status</label>
                                <select name="status" value={formData.status} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-violet-500">
                                    <option value="upcoming">Upcoming</option>
                                    <option value="ongoing">Ongoing</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                        </div>

                        {/* Hosting Club & Date */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Hosting Club</label>
                                <input type="text" name="club" value={formData.club} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Date <span className="text-red-500">*</span></label>
                                <input type="date" name="date" value={formData.date} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" required />
                            </div>
                        </div>

                        {/* Time & Venue */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Start Time</label>
                                <input type="time" name="startTime" value={formData.startTime} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">End Time</label>
                                <input type="time" name="endTime" value={formData.endTime} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Location <span className="text-red-500">*</span></label>
                                <input type="text" name="location" value={formData.location} onChange={handleChange}
                                    placeholder="Main Auditorium" className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Total Seats</label>
                                <input type="number" name="capacity" value={formData.capacity} onChange={handleChange}
                                    className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Poster Image URL</label>
                                <input type="url" name="image" value={formData.image} onChange={handleChange}
                                    placeholder="https://..." className="w-full bg-[#0f0f17] border border-white/10 rounded-2xl px-5 py-4" />
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Description <span className="text-red-500">*</span></label>
                            <textarea name="description" value={formData.description} onChange={handleChange}
                                rows="5"
                                placeholder="Describe the event..."
                                className="w-full bg-[#0f0f17] border border-white/10 rounded-3xl px-5 py-4 focus:outline-none focus:border-violet-500"
                                required></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 py-5 rounded-2xl text-lg font-semibold transition-all duration-300"
                        >
                            Create Event
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default CreateEvent;