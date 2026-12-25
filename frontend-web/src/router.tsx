import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { PrivateLayout } from './components/layout/PrivateLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';

import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { EmailVerificationPage } from './pages/EmailVerificationPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { DashboardPage } from './pages/DashboardPage';
import { CalendarPage } from './pages/CalendarPage';
import { ChatPage } from './pages/ChatPage';
import { ClassesPage } from './pages/ClassesPage';
import { LibraryPage } from './pages/LibraryPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { UsersPage } from './pages/UsersPage';

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/email-verification" element={<EmailVerificationPage />} />
        <Route path="/login" element={<ProtectedRoute onlyUnAuth><LoginPage /></ProtectedRoute>} />
        <Route path="/register" element={<ProtectedRoute onlyUnAuth><RegisterPage /></ProtectedRoute>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Protected */}
      <Route
        element={
          <ProtectedRoute>
            <PrivateLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/chats" element={<ChatPage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/users" element={<UsersPage />} />
      </Route>
    </>
  )
);