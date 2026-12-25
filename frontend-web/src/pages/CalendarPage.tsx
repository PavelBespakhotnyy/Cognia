import { useState } from 'react';
import './CalendarPage.css';
import { mockLessons } from '../mocks/lessons.mock';
import type { Lesson } from '../mocks/lessons.mock';



export function CalendarPage() {
  const [view, setView] = useState<'week' | 'month'>('week');
  const [filterStudent, setFilterStudent] = useState<string>('all');

  const students = Array.from(new Set(mockLessons.map((l) => l.studentName)));

const filteredLessons = mockLessons.filter(
  (l) => filterStudent === 'all' || l.studentName === filterStudent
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
            <div className="calendar-lesson-student">{lesson.studentName}</div>
            <div className="calendar-lesson-subject">{lesson.subject}</div>
            <div className="calendar-lesson-date">{lesson.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}