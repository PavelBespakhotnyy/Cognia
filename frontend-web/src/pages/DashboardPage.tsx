import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import type { RootState } from '../store';
import './DashboardPage.css';

export function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const upcomingLessons = [
    { id: 1, student: 'Lucía Gómez', subject: 'Math', time: '16:00', ready: true },
    { id: 2, student: 'Carlos Ruiz', subject: 'Physics', time: '18:00', ready: false },
    { id: 3, student: 'Ana Pérez', subject: 'Chemistry', time: '20:00', ready: true },
  ];

  const unpaidStudents = 2;

  const unreadMessages = [
    { id: 1, from: 'Roberto Gómez', text: 'Thanks for the report!' },
    { id: 2, from: 'Lucía Gómez', text: 'Can we reschedule?' },
  ];

  return (
    <div className="dashboard">
      <header className="dashboard-greeting">
        <h1>Good afternoon, {user?.firstName || 'Tutor'}!</h1>
        <p>{today}</p>
      </header>

      <div className="dashboard-grid">
        {/* Top-left: nearest classrooms */}
        <section className="dashboard-card dashboard-card--lessons">
          <div className="dashboard-card-header">
            <h2>Upcoming Lessons</h2>
            <Link to="/calendar" className="cta-button small">Calendar</Link>
          </div>
          <ul className="lesson-list">
            {upcomingLessons.map((lesson) => (
              <li key={lesson.id} className="lesson-item">
                <span className={`lesson-status ${lesson.ready ? 'ready' : 'pending'}`}>
                  {lesson.ready ? '✓' : '!'}
                </span>
                <span className="lesson-student">{lesson.student}</span>
                <span className="lesson-subject">{lesson.subject}</span>
                <span className="lesson-time">{lesson.time}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Top-right: calendar */}
        <section className="dashboard-card dashboard-card--calendar">
          <h2>Month</h2>
          <div className="mini-calendar">
            {Array.from({ length: 30 }, (_, i) => (
              <div key={i} className="mini-calendar-day">{i + 1}</div>
            ))}
          </div>
        </section>

        {/* Bottom-left: payments */}
        <section className="dashboard-card dashboard-card--payments">
          <h2>Payments</h2>
          <Link to="/payments" className="dashboard-payment-link">
            💸 Students awaiting payment: {unpaidStudents}
          </Link>
        </section>

        {/* Bottom-right: chats */}
        <section className="dashboard-card dashboard-card--chats">
          <div className="dashboard-card-header">
            <h2>Chats</h2>
            <Link to="/chats" className="link-button">View all →</Link>
          </div>
          <ul className="message-list">
            {unreadMessages.map((msg) => (
              <li key={msg.id} className="message-item">
                <strong>{msg.from}:</strong> {msg.text}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}