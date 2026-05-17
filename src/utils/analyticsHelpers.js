export const calculateAttendanceRate = (total, attended) => {
    return total === 0 ? 0 : Math.round((attended / total) * 100);
};

export const getTopEvents = (events) => {
    return [...events].sort((a, b) => b.registered - a.registered).slice(0, 5);
};