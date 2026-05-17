import { useState, useEffect } from 'react';
import EventCard from '../../components/events/EventCard';
import { seedData } from '../../data/seedData';

export default function Bookmarks() {
    const [bookmarks, setBookmarks] = useState([]);

    useEffect(() => {
        setBookmarks([seedData.events[1]]); // Cultural Fest as bookmark
    }, []);

    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">Bookmarks</h1>
            <p className="text-gray-400 mb-8">Saved Events ({bookmarks.length})</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarks.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>

            {bookmarks.length === 0 && (
                <p className="text-center text-gray-400 py-20">No bookmarks yet. Start saving interesting events!</p>
            )}
        </div>
    );
}