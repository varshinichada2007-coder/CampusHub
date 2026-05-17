import { createContext, useContext, useState, useEffect } from 'react';
import { seedData } from '../data/seedData';
import { useNotifications } from './NotificationContext';

const EventContext = createContext();

export const EventProvider = ({ children }) => {
    const { addNotification } = useNotifications();

    const [events, setEvents] = useState(() => {
        const saved = localStorage.getItem('events');
        return saved ? JSON.parse(saved) : seedData.events;
    });
    
    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('events', JSON.stringify(events));
    }, [events]);

    useEffect(() => {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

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