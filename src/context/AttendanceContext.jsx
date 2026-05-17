import { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';
import { useRegistration } from './RegistrationContext';

const AttendanceContext = createContext();

export const AttendanceProvider = ({ children }) => {
    const { addNotification } = useNotifications();
    const { registrations } = useRegistration();

    const [attendance, setAttendance] = useState(() => {
        const saved = localStorage.getItem('attendance');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('attendance', JSON.stringify(attendance));
    }, [attendance]);

    const markAttendance = (registrationId) => {
        // Check if already marked
        if (attendance.some(a => a.registrationId === registrationId)) {
            return { success: false, message: 'Attendance already marked for this ID.' };
        }

        // Find the registration to get event details
        const reg = registrations.find(r => r.registrationId === registrationId);
        
        if (!reg) {
            return { success: false, message: 'Invalid Registration ID.' };
        }

        const newRecord = {
            id: Date.now(),
            registrationId,
            eventId: reg.eventId,
            timestamp: new Date().toISOString()
        };

        setAttendance(prev => [...prev, newRecord]);
        
        // Notify the student
        addNotification(`Certificate Available! Your attendance for ${reg.eventTitle} was marked.`);

        return { success: true, message: 'Attendance marked successfully.' };
    };

    const isAttended = (registrationId) => {
        return attendance.some(a => a.registrationId === registrationId);
    };

    return (
        <AttendanceContext.Provider value={{ attendance, markAttendance, isAttended }}>
            {children}
        </AttendanceContext.Provider>
    );
};

export const useAttendance = () => useContext(AttendanceContext);
