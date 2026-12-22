import { useState } from 'react';
import './CalendarPage.css';

interface Lesson {
  id: number;
  student: string;
  subject: string;
  date: string; // ISO: YYYY-MM-DD
  time: string;
  status: 'completed' | 'scheduled' | 'cancelled';
}

// Мок-данные
const mockLessons: Lesson[] = [
  { id: 1, student: 'Lucía Gómez', subject: 'Math', date: '2026-12-22', time: '16:00', status: 'completed' },
  { id: 2, student: 'Carlos Ruiz', subject: 'Physics', date: '2026-12-22', time: '18:00', status: 'scheduled' },
  { id: 3, student: 'Ana Pérez', subject: 'Chemistry', date: '2026-12-23', time: '20:00', status: 'scheduled' },
  { id: 4, student: 'Lucía Gómez', subject: 'Math', date: '2026-12-24', time: '16:00', status: 'cancelled' },
  { id: 5, student: 'Carlos Ruiz', subject: 'Physics', date: '2026-12-25', time: '18:00', status: 'scheduled' },
];

export function CalendarPage() {
  const [view, setView] = useState<'week' | 'month'>('week');
  const [filterStudent, setFilterStudent] = useState<string>('all');

  const students = Array.from(new Set(mockLessons.map((l) => l.student)));

  const filteredLessons = mockLessons.filter(
    (l) => filterStudent === 'all' || l.student === filterStudent
  );

  return (
    <div className="calendar-page">
      <header className="calendar-header">
        <h1>Calendar</h1>
        <div className="calendar-controls">
          <select
            value={filterStudent}
            onChange={(e) => setFilterStudent(e.target.value)}
            className="form-select"
          >
            <option value="all">All students</option>
            {students.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="view-toggle">
            <button
              className={view === 'week' ? 'active' : ''}
              onClick={() => setView('week')}
            >
              Week
            </button>
            <button
              className={view === 'month' ? 'active' : ''}
              onClick={() => setView('month')}
            >
              Month
            </button>
          </div>
        </div>
      </header>

      <div className="calendar-grid">
        {filteredLessons.map((lesson) => (
          <div
            key={lesson.id}
            className={`calendar-lesson calendar-lesson--${lesson.status}`}
          >
            <div className="calendar-lesson-time">{lesson.time}</div>
            <div className="calendar-lesson-student">{lesson.student}</div>
            <div className="calendar-lesson-subject">{lesson.subject}</div>
            <div className="calendar-lesson-date">{lesson.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}