import { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';

const ClubContext = createContext();

export const ClubProvider = ({ children }) => {
    const { addNotification } = useNotifications();

    const [requestedClubs, setRequestedClubs] = useState(() => {
        const saved = localStorage.getItem('requested_clubs');
        return saved ? JSON.parse(saved) : [];
    });

    const [joinedClubs, setJoinedClubs] = useState(() => {
        const saved = localStorage.getItem('joined_clubs');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('requested_clubs', JSON.stringify(requestedClubs));
    }, [requestedClubs]);

    useEffect(() => {
        localStorage.setItem('joined_clubs', JSON.stringify(joinedClubs));
    }, [joinedClubs]);

    const requestJoinClub = (club, studentName = 'A student') => {
        if (!requestedClubs.includes(club.id) && !joinedClubs.includes(club.id)) {
            setRequestedClubs(prev => [...prev, club.id]);

            // Notify the student
            addNotification(`Your request to join "${club.name}" has been sent. Pending admin approval.`);

            // Send a detailed notification to the admin panel
            const savedAdmin = localStorage.getItem('admin_notifications');
            const adminNotifs = savedAdmin ? JSON.parse(savedAdmin) : [];
            const newAdminNotif = {
                id: Date.now(),
                message: `🏫 ${studentName} requested to join "${club.name}". Review in the Members section.`,
                time: 'Just now',
                read: false,
                type: 'club_request',
                clubId: club.id,
                clubName: club.name,
            };
            localStorage.setItem('admin_notifications', JSON.stringify([newAdminNotif, ...adminNotifs]));
        }
    };

    // Admin approves a student's club request
    const approveJoinClub = (clubId) => {
        if (!joinedClubs.includes(clubId)) {
            setJoinedClubs(prev => [...prev, clubId]);
            setRequestedClubs(prev => prev.filter(id => id !== clubId));

            // Notify the student that they were approved
            addNotification(`✅ Your request to join the club has been approved! You are now a member.`);
        }
    };

    const hasRequested = (clubId) => requestedClubs.includes(clubId);
    const hasJoined = (clubId) => joinedClubs.includes(clubId);

    return (
        <ClubContext.Provider value={{ requestedClubs, joinedClubs, requestJoinClub, approveJoinClub, hasRequested, hasJoined }}>
            {children}
        </ClubContext.Provider>
    );
};

export const useClubs = () => useContext(ClubContext);
