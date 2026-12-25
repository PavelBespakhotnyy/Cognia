import { useState } from 'react';
import './UsersPage.css';
import { mockStudents } from '../mocks/students.mock';
import { mockParents } from '../mocks/parents.mock';

type Tab = 'students' | 'parents';


export function UsersPage() {
  const [tab, setTab] = useState<Tab>('students');
  const [search, setSearch] = useState('');

  const filteredStudents = mockStudents.filter((s) =>
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(search.toLowerCase())
  );
  const filteredParents = mockParents.filter((p) =>
    `${p.firstName} ${p.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="users-page">
      <header className="users-header">
        <h1>Students & Parents</h1>
        <div className="users-header-actions">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
          <button className="cta-button">
            {tab === 'students' ? 'Add Student' : 'Add Parent'}
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="users-tabs">
        <button
          className={tab === 'students' ? 'active' : ''}
          onClick={() => setTab('students')}
        >
          Students ({mockStudents.length})
        </button>
        <button
          className={tab === 'parents' ? 'active' : ''}
          onClick={() => setTab('parents')}
        >
          Parents ({mockParents.length})
        </button>
      </div>

      {/* Students */}
      {tab === 'students' && (
        <div className="users-grid">
          {filteredStudents.map((s) => (
            <div key={s.id} className="user-card">
              <div className="user-card-avatar">
                {s.firstName[0]}{s.lastName[0]}
              </div>
              <div className="user-card-info">
                <h3>{s.firstName} {s.lastName}</h3>
                <p className="user-card-sub">{s.gradeLevel} · {s.schoolName}</p>
                {s.phone && <p className="user-card-line">📞 {s.phone}</p>}
                {s.parentName && <p className="user-card-line">👨‍👩‍👧 Parent: {s.parentName}</p>}
              </div>
              <span className={`user-card-badge ${s.paymentStatus === 'PAID' ? 'paid' : 'pending'}`}>
                {s.paymentStatus === 'PAID' ? 'Paid' : 'Payment pending'}
              </span>
            </div>
          ))}
          {filteredStudents.length === 0 && (
            <p className="users-empty">No students match your search.</p>
          )}
        </div>
      )}

      {/* Parents */}
      {tab === 'parents' && (
        <div className="users-grid">
          {filteredParents.map((p) => (
            <div key={p.id} className="user-card">
              <div className="user-card-avatar">
                {p.firstName[0]}{p.lastName[0]}
              </div>
              <div className="user-card-info">
                <h3>{p.firstName} {p.lastName}</h3>
                <p className="user-card-line">📞 {p.phone}</p>
                <p className="user-card-line">
                  💳 {p.preferredPaymentMethod === 'TRANSFER' ? 'Bank Transfer' : 'Credit / Debit Card'}
                </p>
                <p className="user-card-line">
                  👧 Children: {p.children.join(', ')}
                </p>
              </div>
            </div>
          ))}
          {filteredParents.length === 0 && (
            <p className="users-empty">No parents match your search.</p>
          )}
        </div>
      )}
    </div>
  );
}