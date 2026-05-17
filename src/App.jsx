import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Contexts
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import { RegistrationProvider } from './context/RegistrationContext';
import { NotificationProvider } from './context/NotificationContext';
import { ClubProvider } from './context/ClubContext';
import { BookmarkProvider } from './context/BookmarkContext';
import { AttendanceProvider } from './context/AttendanceContext';
import { AnnouncementProvider } from './context/AnnouncementContext';

// Pages
import LandingPage from './pages/public/LandingPage';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

// Layouts
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import Events from './pages/student/Events';
import EventDetails from './pages/student/EventDetails';
import MyEvents from './pages/student/MyEvents';
import Bookmarks from './pages/student/Bookmarks';
import Profile from './pages/student/Profile';
import ResumeBuilder from './pages/student/ResumeBuilder';
import Clubs from './pages/student/Clubs';
import StudentCalendar from './pages/student/StudentCalendar';
import Leaderboard from './pages/student/Leaderboard';
import MyFeedback from './pages/student/MyFeedback';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageEvents from './pages/admin/ManageEvents';
import CreateEvent from './pages/admin/CreateEvent';
import QRScanner from './pages/admin/QRScanner';
import Participants from './pages/admin/Participants';
import Analytics from './pages/admin/Analytics';
import Calendar from './pages/admin/Calendar';
import Announcements from './pages/admin/Announcements';
import FeedbackAdmin from './pages/admin/FeedbackAdmin';

import ProtectedRoute from './components/routes/ProtectedRoute';
import RoleRoute from './components/routes/RoleRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <EventProvider>
            <RegistrationProvider>
              <ClubProvider>
                <BookmarkProvider>
                  <AttendanceProvider>
                    <AnnouncementProvider>
                      <Router>
                        <Routes>
                          {/* Public Routes */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />

                  {/* Student Routes */}
                  <Route
                    path="/student/*"
                    element={
                      <ProtectedRoute>
                        <RoleRoute allowedRoles={['student']}>
                          <StudentLayout />
                        </RoleRoute>
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="events" element={<Events />} />
                    <Route path="events/:id" element={<EventDetails />} />
                    <Route path="my-events" element={<MyEvents />} />
                    <Route path="bookmarks" element={<Bookmarks />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="clubs" element={<Clubs />} />
                    <Route path="resume-builder" element={<ResumeBuilder />} />
                    <Route path="calendar" element={<StudentCalendar />} />
                    <Route path="leaderboard" element={<Leaderboard />} />
                    <Route path="my-feedback" element={<MyFeedback />} />
                  </Route>

                  {/* Admin Routes */}
                  <Route
                    path="/admin/*"
                    element={
                      <ProtectedRoute>
                        <RoleRoute allowedRoles={['admin']}>
                          <AdminLayout />
                        </RoleRoute>
                      </ProtectedRoute>
                    }
                  >
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="manage-events" element={<ManageEvents />} />
                    <Route path="create-event" element={<CreateEvent />} />
                    <Route path="qr-scanner" element={<QRScanner />} />
                    <Route path="participants" element={<Participants />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="calendar" element={<Calendar />} />
                    <Route path="announcements" element={<Announcements />} />
                    <Route path="feedback" element={<FeedbackAdmin />} />
                  </Route>

                        <Route path="*" element={<div className="text-white text-center py-20">404 - Page Not Found</div>} />
                        </Routes>
                      </Router>
                    </AnnouncementProvider>
                  </AttendanceProvider>
                </BookmarkProvider>
              </ClubProvider>
            </RegistrationProvider>
          </EventProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;