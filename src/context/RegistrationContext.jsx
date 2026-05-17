import { createContext, useContext, useState, useEffect } from 'react';
import { generateRegistrationId } from '../utils/qrHelpers';
import { useAuth } from './AuthContext';
import { seedData } from '../data/seedData';

const RegistrationContext = createContext();

export const RegistrationProvider = ({ children }) => {
    const { user } = useAuth();

    // Initialize from localStorage with fallback to seedData
    const [allRegistrations, setAllRegistrations] = useState(() => {
        const saved = localStorage.getItem('global_registrations');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.length > 0) return parsed;
        }
        return seedData.registrations;
    });

    // Save to localStorage whenever registrations change
    useEffect(() => {
        localStorage.setItem('global_registrations', JSON.stringify(allRegistrations));
    }, [allRegistrations]);

    // Filtered for current user
    const registrations = user?.role === 'admin' 
        ? allRegistrations 
        : allRegistrations.filter(r => r.userId === user?.id);

    const registerForEvent = (event, studentName = 'Student') => {
        // Prevent duplicate registrations
        if (allRegistrations.some(r => r.eventId === event.id && r.userId === user?.id)) return;

        const registration = {
            id: Date.now(),
            registrationId: generateRegistrationId(),
            eventId: event.id,
            eventTitle: event.title,
            studentName: user?.name || studentName,
            studentEmail: user?.email || 'student@campus.edu',
            userId: user?.id,
            date: new Date().toISOString(),
            status: "Confirmed"
        };

        setAllRegistrations(prev => [...prev, registration]);
        return registration;
    };

    const unregisterFromEvent = (eventId) => {
        setAllRegistrations(prev => prev.filter(r => !(r.eventId === eventId && r.userId === user?.id)));
    };

    const isRegistered = (eventId) => {
        return registrations.some(r => r.eventId === eventId);
    };

    return (
        <RegistrationContext.Provider value={{ registrations, allRegistrations, registerForEvent, unregisterFromEvent, isRegistered }}>
            {children}
        </RegistrationContext.Provider>
    );
};

export const useRegistration = () => useContext(RegistrationContext);