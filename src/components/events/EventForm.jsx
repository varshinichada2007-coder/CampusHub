import { useState } from 'react';

export default function EventForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        title: '',
        club: '',
        date: '',
        venue: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Same form fields as CreateEvent.jsx */}
            <input name="title" placeholder="Event Title" onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4" required />
            {/* ... other fields ... */}
            <button type="submit" className="w-full py-4 bg-violet-600 rounded-2xl font-semibold">Save Event</button>
        </form>
    );
}