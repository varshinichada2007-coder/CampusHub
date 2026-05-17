import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const { user } = useAuth();
    const notifKey = user ? `notifications_${user.id}` : 'notifications';

    // Initialize from localStorage or fallback to default
    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem(notifKey);
        if (saved) return JSON.parse(saved);
        return [
            { id: 1, message: "Welcome to SmartCampus!", time: "Just now", read: false }
        ];
    });

    // Re-sync when user changes
    useEffect(() => {
        const saved = localStorage.getItem(notifKey);
        if (saved) {
            setNotifications(JSON.parse(saved));
        } else {
            setNotifications([
                { id: 1, message: "Welcome to SmartCampus!", time: "Just now", read: false }
            ]);
        }
    }, [notifKey]);

    // Save to localStorage whenever notifications change
    useEffect(() => {
        localStorage.setItem(notifKey, JSON.stringify(notifications));
    }, [notifications, notifKey]);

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