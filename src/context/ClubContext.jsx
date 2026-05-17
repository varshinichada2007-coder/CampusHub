import { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';
import { useAuth } from './AuthContext';

const ClubContext = createContext();

export const ClubProvider = ({ children }) => {
    const { addNotification } = useNotifications();
    const { user } = useAuth();
    
    const reqKey = user ? `requested_clubs_${user.id}` : 'requested_clubs';
    const joinKey = user ? `joined_clubs_${user.id}` : 'joined_clubs';

    const [requestedClubs, setRequestedClubs] = useState(() => {
        const saved = localStorage.getItem(reqKey);
        return saved ? JSON.parse(saved) : [];
    });

    const [joinedClubs, setJoinedClubs] = useState(() => {
        const saved = localStorage.getItem(joinKey);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        const savedReq = localStorage.getItem(reqKey);
        setRequestedClubs(savedReq ? JSON.parse(savedReq) : []);
        
        const savedJoin = localStorage.getItem(joinKey);
        setJoinedClubs(savedJoin ? JSON.parse(savedJoin) : []);
    }, [reqKey, joinKey]);

    useEffect(() => {
        localStorage.setItem(reqKey, JSON.stringify(requestedClubs));
    }, [requestedClubs, reqKey]);

    useEffect(() => {
        localStorage.setItem(joinKey, JSON.stringify(joinedClubs));
    }, [joinedClubs, joinKey]);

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
