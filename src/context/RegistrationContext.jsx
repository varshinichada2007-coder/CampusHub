import { createContext, useContext, useState, useEffect } from 'react';
import { generateRegistrationId } from '../utils/qrHelpers';

const RegistrationContext = createContext();

export const RegistrationProvider = ({ children }) => {
    // Initialize from localStorage
    const [registrations, setRegistrations] = useState(() => {
        const saved = localStorage.getItem('registrations');
        return saved ? JSON.parse(saved) : [];
    });

    // Save to localStorage whenever registrations change
    useEffect(() => {
        localStorage.setItem('registrations', JSON.stringify(registrations));
    }, [registrations]);

    const registerForEvent = (event, studentName = 'Student') => {
        // Prevent duplicate registrations
        if (registrations.some(r => r.eventId === event.id)) return;

        const registration = {
            id: Date.now(),
            registrationId: generateRegistrationId(),
            eventId: event.id,
            eventTitle: event.title,
            studentName: studentName,
            date: new Date().toISOString(),
            status: "Confirmed"
        };

        setRegistrations(prev => [...prev, registration]);
        return registration;
    };

    const unregisterFromEvent = (eventId) => {
        setRegistrations(prev => prev.filter(r => r.eventId !== eventId));
    };

    const isRegistered = (eventId) => {
        return registrations.some(r => r.eventId === eventId);
    };

    return (
        <RegistrationContext.Provider value={{ registrations, registerForEvent, unregisterFromEvent, isRegistered }}>
            {children}
        </RegistrationContext.Provider>
    );
};

export const useRegistration = () => useContext(RegistrationContext);