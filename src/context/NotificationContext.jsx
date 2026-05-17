import { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    // Initialize from localStorage or fallback to default
    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('notifications');
        if (saved) return JSON.parse(saved);
        return [
            { id: 1, message: "Hackathon registration is now open!", time: "2h ago", read: false },
            { id: 2, message: "Your attendance for AI Summit has been marked", time: "Yesterday", read: true }
        ];
    });

    // Save to localStorage whenever notifications change
    useEffect(() => {
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }, [notifications]);

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const addNotification = (message) => {
        const newNotification = {
            id: Date.now(),
            message,
            time: "Just now",
            read: false
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const addAdminNotification = (message) => {
        const savedAdmin = localStorage.getItem('admin_notifications');
        const adminNotifs = savedAdmin ? JSON.parse(savedAdmin) : [];
        const newNotif = {
            id: Date.now(),
            message,
            time: "Just now",
            read: false
        };
        localStorage.setItem('admin_notifications', JSON.stringify([newNotif, ...adminNotifs]));
    };

    return (
        <NotificationContext.Provider value={{ notifications, markAsRead, addNotification, addAdminNotification }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => useContext(NotificationContext);