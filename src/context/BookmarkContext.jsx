import { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
    const { addNotification } = useNotifications();

    const [bookmarkedEvents, setBookmarkedEvents] = useState(() => {
        const saved = localStorage.getItem('bookmarked_events');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('bookmarked_events', JSON.stringify(bookmarkedEvents));
    }, [bookmarkedEvents]);

    const toggleBookmark = (eventId, eventTitle) => {
        setBookmarkedEvents(prev => {
            if (prev.includes(eventId)) {
                addNotification(`Removed ${eventTitle} from bookmarks.`);
                return prev.filter(id => id !== eventId);
            } else {
                addNotification(`Added ${eventTitle} to bookmarks!`);
                return [...prev, eventId];
            }
        });
    };

    const isBookmarked = (eventId) => bookmarkedEvents.includes(eventId);

    return (
        <BookmarkContext.Provider value={{ bookmarkedEvents, toggleBookmark, isBookmarked }}>
            {children}
        </BookmarkContext.Provider>
    );
};

export const useBookmarks = () => useContext(BookmarkContext);
