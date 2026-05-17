export const seedData = {
    events: [
        {
            id: 1,
            title: "AI & Machine Learning Summit",
            club: "TechNova Club",
            date: "2026-05-21",
            venue: "Seminar Hall B",
            status: "Upcoming",
            registered: 43, // Adjusted down (was 45) since we seed 2 registrations in context
            totalSeats: 200,
            description: "Join us for an exciting summit on latest AI trends.",
            emoji: "🧠"
        },
        {
            id: 2,
            title: "Annual Cultural Fest 2026",
            club: "Cultural Society",
            date: "2026-05-15",
            venue: "Main Auditorium",
            status: "Upcoming",
            registered: 117, // Adjusted down (was 120) since we seed 3 registrations in context
            totalSeats: 500,
            description: "Biggest cultural event of the year.",
            emoji: "🎭"
        },
        {
            id: 3,
            title: "Hackathon 2026",
            club: "TechNova Club",
            date: "2026-05-25",
            venue: "Innovation Hub",
            status: "Upcoming",
            registered: 78, // Adjusted down (was 80) since we seed 2 registrations in context
            totalSeats: 150,
            description: "Build the future in 24 hours.",
            emoji: "💻"
        }
    ],
    registrations: [
        {
            id: 10001,
            registrationId: "REG-874251",
            eventId: 1,
            eventTitle: "AI & Machine Learning Summit",
            studentName: "Sarah Connor",
            studentEmail: "sconnor@campus.edu",
            userId: "student_sarah",
            date: "2026-05-16T10:30:00.000Z",
            status: "Confirmed"
        },
        {
            id: 10002,
            registrationId: "REG-912847",
            eventId: 1,
            eventTitle: "AI & Machine Learning Summit",
            studentName: "Bruce Wayne",
            studentEmail: "bwayne@campus.edu",
            userId: "student_bruce",
            date: "2026-05-16T11:15:00.000Z",
            status: "Confirmed"
        },
        {
            id: 10003,
            registrationId: "REG-120485",
            eventId: 2,
            eventTitle: "Annual Cultural Fest 2026",
            studentName: "Jim Halpert",
            studentEmail: "jhalpert@campus.edu",
            userId: "student_jim",
            date: "2026-05-15T09:00:00.000Z",
            status: "Confirmed"
        },
        {
            id: 10004,
            registrationId: "REG-582910",
            eventId: 2,
            eventTitle: "Annual Cultural Fest 2026",
            studentName: "Pam Beesly",
            studentEmail: "pbeesly@campus.edu",
            userId: "student_pam",
            date: "2026-05-15T09:05:00.000Z",
            status: "Confirmed"
        },
        {
            id: 10005,
            registrationId: "REG-374829",
            eventId: 2,
            eventTitle: "Annual Cultural Fest 2026",
            studentName: "Michael Scott",
            studentEmail: "mscott@campus.edu",
            userId: "student_michael",
            date: "2026-05-15T14:22:00.000Z",
            status: "Confirmed"
        },
        {
            id: 10006,
            registrationId: "REG-463821",
            eventId: 3,
            eventTitle: "Hackathon 2026",
            studentName: "Peter Parker",
            studentEmail: "pparker@campus.edu",
            userId: "student_peter",
            date: "2026-05-16T15:40:00.000Z",
            status: "Confirmed"
        },
        {
            id: 10007,
            registrationId: "REG-628491",
            eventId: 3,
            eventTitle: "Hackathon 2026",
            studentName: "Clark Kent",
            studentEmail: "ckent@campus.edu",
            userId: "student_clark",
            date: "2026-05-16T16:10:00.000Z",
            status: "Confirmed"
        }
    ],
    feedbacks: [
        {
            id: 20001,
            eventId: 1,
            eventTitle: "AI & Machine Learning Summit",
            studentName: "Sarah Connor",
            rating: 5,
            comment: "Absolutely mind-blowing summit! The generative AI keynotes were extremely informative.",
            date: "2026-05-16T12:00:00.000Z"
        },
        {
            id: 20002,
            eventId: 1,
            eventTitle: "AI & Machine Learning Summit",
            studentName: "Bruce Wayne",
            rating: 4,
            comment: "Excellent organization and great speakers. Learned a lot about neural nets.",
            date: "2026-05-16T13:30:00.000Z"
        },
        {
            id: 20003,
            eventId: 2,
            eventTitle: "Annual Cultural Fest 2026",
            studentName: "Jim Halpert",
            rating: 5,
            comment: "The cultural society did a phenomenal job. Best event of the year hands down!",
            date: "2026-05-15T18:00:00.000Z"
        },
        {
            id: 20004,
            eventId: 2,
            eventTitle: "Annual Cultural Fest 2026",
            studentName: "Pam Beesly",
            rating: 4,
            comment: "Super colorful and fun! Loved the music performances.",
            date: "2026-05-15T19:00:00.000Z"
        },
        {
            id: 20005,
            eventId: 3,
            eventTitle: "Hackathon 2026",
            studentName: "Peter Parker",
            rating: 5,
            comment: "Non-stop coding, amazing food, and epic mentors. Can't wait for the next one!",
            date: "2026-05-16T17:00:00.000Z"
        }
    ]
};