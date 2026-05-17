import { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';

const AnnouncementContext = createContext();

export const AnnouncementProvider = ({ children }) => {
    const { addNotification } = useNotifications();

    const [announcements, setAnnouncements] = useState(() => {
        const saved = localStorage.getItem('announcements');
        return saved ? JSON.parse(saved) : [
            {
                id: 1,
                title: "Hackathon 2026 Registration Now Open!",
                body: "Register now for the biggest hackathon of the year. Limited seats available. Form your team and sign up before May 20th.",
                relatedEvent: "Hackathon 2026 - Build the Future",
                date: "10 May 2026"
            },
            {
                id: 2,
                title: "Cultural Fest Volunteers Needed",
                body: "We are looking for enthusiastic volunteers for the Annual Cultural Fest. Sign up at the Student Activity Center.",
                relatedEvent: "Annual Cultural Fest 2026",
                date: "9 May 2026"
            },
            {
                id: 3,
                title: "Campus Wi-Fi Upgrade",
                body: "The campus Wi-Fi network will be upgraded this weekend. Expect intermittent connectivity on Saturday night.",
                relatedEvent: null,
                date: "8 May 2026"
            }
        ];
    });

    useEffect(() => {
        localStorage.setItem('announcements', JSON.stringify(announcements));
    }, [announcements]);

    const addAnnouncement = (announcement) => {
        const newAnnouncement = {
            id: Date.now(),
            ...announcement,
            date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        };
        setAnnouncements(prev => [newAnnouncement, ...prev]);
        
        // Blast notification to students
        addNotification(`New Announcement: ${newAnnouncement.title}`);
    };

    const deleteAnnouncement = (id) => {
        setAnnouncements(prev => prev.filter(a => a.id !== id));
    };

    return (
        <AnnouncementContext.Provider value={{ announcements, addAnnouncement, deleteAnnouncement }}>
            {children}
        </AnnouncementContext.Provider>
    );
};

export const useAnnouncements = () => useContext(AnnouncementContext);
