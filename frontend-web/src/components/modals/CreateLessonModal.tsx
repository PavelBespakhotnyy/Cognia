import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { BaseModal } from './BaseModal';
import { addLesson } from '../../store/classesSlice';
import { mockStudents } from '../../mocks/students.mock';
import type { AppDispatch } from '../../store';

interface CreateLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateLessonModal({ isOpen, onClose }: CreateLessonModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [studentId, setStudentId] = useState('1');
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [price, setPrice] = useState('25');
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const student = mockStudents.find((s) => s.id === studentId);
    if (!student) return;

    dispatch(
      addLesson({
        id: String(Date.now()),
        studentId,
        studentName: `${student.firstName} ${student.lastName}`,
        subject,
        date,
        time,
        price: Number(price),
        status: 'scheduled',
        topic,
      })
    );

    // Reset form
    setSubject('');
    setDate('');
    setTime('');
    setPrice('25');
    setTopic('');
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Create Lesson">
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="form-group">
          <label>Student</label>
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="form-select"
          >
            {mockStudents.map((s) => (
              <option key={s.id} value={s.id}>
                {s.firstName} {s.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            required
            placeholder="Math"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price (€)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Topic</label>
            <input
              type="text"
              placeholder="Fractions review"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="cta-button">
            Create Lesson
          </button>
        </div>
      </form>
    </BaseModal>
  );
}