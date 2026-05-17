import { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';
import { useAuth } from './AuthContext';

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
    const { addNotification } = useNotifications();
    const { user } = useAuth();
    const bkmkKey = user ? `bookmarked_events_${user.id}` : 'bookmarked_events';

    const [bookmarkedEvents, setBookmarkedEvents] = useState(() => {
        const saved = localStorage.getItem(bkmkKey);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        const saved = localStorage.getItem(bkmkKey);
        if (saved) {
            setBookmarkedEvents(JSON.parse(saved));
        } else {
            setBookmarkedEvents([]);
        }
    }, [bkmkKey]);

    useEffect(() => {
        localStorage.setItem(bkmkKey, JSON.stringify(bookmarkedEvents));
    }, [bookmarkedEvents, bkmkKey]);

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
