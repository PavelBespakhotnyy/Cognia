import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { markAsPaid, deletePayment } from '../store/paymentsSlice';
import './PaymentsPage.css';

type StatusFilter = 'all' | 'PAID' | 'PENDING';

export function PaymentsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const payments = useSelector((state: RootState) => state.payments.payments);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [studentFilter, setStudentFilter] = useState('all');

  const students = Array.from(new Set(payments.map((p) => p.studentName)));

  const filtered = payments.filter((p) => {
    const statusMatch = statusFilter === 'all' || p.status === statusFilter;
    const studentMatch = studentFilter === 'all' || p.studentName === studentFilter;
    return statusMatch && studentMatch;
  });

  // Debt amount (all PENDING)
  const totalPending = payments
    .filter((p) => p.status === 'PENDING')
    .reduce((sum, p) => sum + p.amount, 0);

  // Total earned (all PAID)
  const totalPaid = payments
    .filter((p) => p.status === 'PAID')
    .reduce((sum, p) => sum + p.amount, 0);

  // Unique students with debt
  const pendingStudents = new Set(
    payments.filter((p) => p.status === 'PENDING').map((p) => p.studentName)
  );

  return (
    <div className="payments-page">
      <header className="payments-header">
        <h1>Payments</h1>
        <div className="payments-header-actions">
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

          <div className="payments-status-filter">
            {(['all', 'PAID', 'PENDING'] as StatusFilter[]).map((s) => (
              <button
                key={s}
                className={statusFilter === s ? 'active' : ''}
                onClick={() => setStatusFilter(s)}
              >
                {s === 'all' ? 'All' : s === 'PAID' ? 'Paid' : 'Pending'}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Summary */}
      <div className="payments-summary">
        <div className="payments-summary-card">
          <span className="payments-summary-label">Total paid</span>
          <span className="payments-summary-value payments-summary-value--paid">
            {totalPaid} €
          </span>
        </div>
        <div className="payments-summary-card">
          <span className="payments-summary-label">Pending</span>
          <span className="payments-summary-value payments-summary-value--pending">
            {totalPending} €
          </span>
        </div>
        <div className="payments-summary-card">
          <span className="payments-summary-label">Students with debt</span>
          <span className="payments-summary-value">
            {pendingStudents.size}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="payments-table-wrapper">
        <table className="payments-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Student</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>{p.date}</td>
                <td>{p.studentName}</td>
                <td>{p.amount} €</td>
                <td>
                  <span className={`payment-badge ${p.status.toLowerCase()}`}>
                    {p.status === 'PAID' ? 'Paid' : 'Pending'}
                  </span>
                </td>
                <td className="payments-actions">
                  {p.status === 'PENDING' && (
                    <button
                      className="payments-mark-paid"
                      onClick={() => dispatch(markAsPaid(p.id))}
                    >
                      Mark as Paid
                    </button>
                  )}
                  <button
                    className="payments-delete"
                    title="Delete"
                    onClick={() => dispatch(deletePayment(p.id))}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="payments-empty">
                  No payments match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}