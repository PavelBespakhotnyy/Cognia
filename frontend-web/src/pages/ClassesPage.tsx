import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { updateLessonStatus, deleteLesson } from '../store/classesSlice';
import { CreateLessonModal } from '../components/modals/CreateLessonModal';
import './ClassesPage.css';

type StatusFilter = 'all' | 'scheduled' | 'completed' | 'cancelled';

export function ClassesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const lessons = useSelector((state: RootState) => state.classes.lessons);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [studentFilter, setStudentFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const students = Array.from(new Set(lessons.map((l) => l.studentName)));

  const filtered = lessons.filter((l) => {
    const statusMatch = statusFilter === 'all' || l.status === statusFilter;
    const studentMatch = studentFilter === 'all' || l.studentName === studentFilter;
    return statusMatch && studentMatch;
  });

  return (
    <div className="classes-page">
      <header className="classes-header">
        <h1>Classes</h1>
        <div className="classes-header-actions">
          <select
            value={studentFilter}
            onChange={(e) => setStudentFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All students</option>
            {students.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <div className="classes-status-filter">
            {(['all', 'scheduled', 'completed', 'cancelled'] as StatusFilter[]).map((s) => (
              <button
                key={s}
                className={statusFilter === s ? 'active' : ''}
                onClick={() => setStatusFilter(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          <button
            className="cta-button"
            onClick={() => setIsModalOpen(true)}
          >
            + New Lesson
          </button>
        </div>
      </header>

      <div className="classes-table-wrapper">
        <table className="classes-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Student</th>
              <th>Subject</th>
              <th>Topic</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id}>
                <td>{l.date}</td>
                <td>{l.time}</td>
                <td>{l.studentName}</td>
                <td>{l.subject}</td>
                <td>{l.topic || '—'}</td>
                <td>{l.price} €</td>
                <td>
                  <span className={`lesson-status-badge ${l.status}`}>
                    {l.status}
                  </span>
                </td>
                <td className="classes-actions">
                  {l.status === 'scheduled' && (
                    <>
                      <button
                        title="Mark as completed"
                        onClick={() =>
                          dispatch(updateLessonStatus({ id: l.id, status: 'completed' }))
                        }
                      >
                        ✓
                      </button>
                      <button
                        title="Cancel"
                        onClick={() =>
                          dispatch(updateLessonStatus({ id: l.id, status: 'cancelled' }))
                        }
                      >
                        ✕
                      </button>
                    </>
                  )}
                  <button
                    title="Delete"
                    onClick={() => dispatch(deleteLesson(l.id))}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="classes-empty">
                  No lessons match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <CreateLessonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}