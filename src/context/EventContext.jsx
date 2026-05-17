import { createContext, useContext, useState, useEffect } from 'react';
import { seedData } from '../data/seedData';
import { useNotifications } from './NotificationContext';
import { useAuth } from './AuthContext';

const EventContext = createContext();

export const EventProvider = ({ children }) => {
    const { addNotification } = useNotifications();
    const { user } = useAuth();
    const bookmarksKey = user ? `bookmarks_${user.id}` : 'bookmarks';

    const getDynamicStatus = (event) => {
        if (!event.date) return event.status || 'Upcoming';
        const eventDate = new Date(event.date);
        const todayZero = new Date();
        todayZero.setHours(0, 0, 0, 0);
        eventDate.setHours(0, 0, 0, 0);

        if (eventDate < todayZero) {
            return 'Completed';
        }
        return event.status || 'Upcoming';
    };

    const [events, setEvents] = useState(() => {
        const saved = localStorage.getItem('events');
        let initial = seedData.events;
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.length >= 5) {
                initial = parsed;
            }
        }
        return initial.map(e => ({
            ...e,
            status: getDynamicStatus(e)
        }));
    });
    
    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem(bookmarksKey);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        const saved = localStorage.getItem(bookmarksKey);
        if (saved) {
            setBookmarks(JSON.parse(saved));
        } else {
            setBookmarks([]);
        }
    }, [bookmarksKey]);

    useEffect(() => {
        localStorage.setItem('events', JSON.stringify(events));
    }, [events]);

    useEffect(() => {
        localStorage.setItem(bookmarksKey, JSON.stringify(bookmarks));
    }, [bookmarks, bookmarksKey]);

    useEffect(() => {
        const savedRegs = localStorage.getItem('global_registrations');
        if (!savedRegs || JSON.parse(savedRegs).length === 0) {
            localStorage.setItem('global_registrations', JSON.stringify(seedData.registrations));
            // Trigger a page reload or state update if needed, but since context initializes before components mount, this works perfectly.
        }
        const savedFeedbacks = localStorage.getItem('feedbacks');
        if (!savedFeedbacks || JSON.parse(savedFeedbacks).length === 0) {
            localStorage.setItem('feedbacks', JSON.stringify(seedData.feedbacks));
        }
    }, []);

    const addEvent = (eventData) => {
        const newEvent = {
            id: Date.now(),
            ...eventData,
            registered: 0,
            spotsLeft: parseInt(eventData.capacity || 100)
        };
        setEvents(prev => [newEvent, ...prev]);
        addNotification(`New Event Created: ${newEvent.title}`);
        return newEvent;
    };

    const updateEvent = (id, updatedData) => {
        setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updatedData } : e));
    };

    const deleteEvent = (id) => {
        setEvents(prev => prev.filter(e => e.id !== id));
    };

    const addBookmark = (event) => {
        if (!bookmarks.find(b => b.id === event.id)) {
            setBookmarks(prev => [...prev, event]);
        }
    };

    const removeBookmark = (id) => {
        setBookmarks(prev => prev.filter(b => b.id !== id));
    };

    return (
        <EventContext.Provider value={{
            events,
            addEvent,
            updateEvent,
            deleteEvent,
            bookmarks,
            addBookmark,
            removeBookmark
        }}>
            {children}
        </EventContext.Provider>
    );
};

export const useEvents = () => useContext(EventContext);