import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store'; // The way to your store
import { updateField } from '../store/registerSlice'; // The path to the slice

export function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 1. We get all the data from Redux
  const formData = useSelector((state: RootState) => state.register);

  // A convenient function for changing fields
  const handleChange = (field: keyof typeof formData, value: string) => {
    dispatch(updateField({ field, value }));
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  // Password matching check
  if (formData.password !== formData.confirmPassword) {
    alert('Passwords do not match');
    return;
  }
  
  console.log('Data from Redux:', formData);
  navigate('/email-verification');
};

  return (
    <div className="sub-view">
      <div className="sub-view-card auth-card wide-card">
        <h2>Create Your Account</h2>
        <p>Join Cognia as a Tutor, Student, or Parent to start your structured learning experience.</p>

        <div className="role-tabs">
          <button type="button" className={`role-tab ${formData.regRole === 'tutor' ? 'active' : ''}`} onClick={() => handleChange('regRole', 'tutor')}>Tutor</button>
          <button type="button" className={`role-tab ${formData.regRole === 'student' ? 'active' : ''}`} onClick={() => handleChange('regRole', 'student')}>Student</button>
          <button type="button" className={`role-tab ${formData.regRole === 'parent' ? 'active' : ''}`} onClick={() => handleChange('regRole', 'parent')}>Parent</button>
        </div>

        <form onSubmit={handleRegisterSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" required placeholder="Elena" value={formData.firstName} onChange={(e) => handleChange('firstName', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" required placeholder="Garcia" value={formData.lastName} onChange={(e) => handleChange('lastName', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" required placeholder={`${formData.regRole}@cognia.dev`} value={formData.email} onChange={(e) => handleChange('email', e.target.value)} />
          </div>

          <div className="form-group">
  <label>Password</label>
  <input
  type="password"
  required
  placeholder="Repeat your password"
  value={formData.confirmPassword}
  onChange={(e) => handleChange('confirmPassword', e.target.value)}
  className={formData.password !== formData.confirmPassword && formData.confirmPassword ? 'error' : ''}
/>
</div>

<div className="form-group">
  <label>Confirm Password</label>
  <input
    type="password"
    required
    placeholder="Repeat your password"
    value={formData.confirmPassword}
    onChange={(e) => handleChange('confirmPassword', e.target.value)}
  />
</div>

          {formData.regRole === 'tutor' && (
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" required placeholder="+34600000001" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>
          )}

          {formData.regRole === 'student' && (
            <>
              <div className="form-group">
                <label>Grade Level</label>
                <input type="text" required placeholder="3 ESO" value={formData.gradeLevel} onChange={(e) => handleChange('gradeLevel', e.target.value)} />
              </div>
              <div className="form-group">
                <label>School Name</label>
                <input type="text" required placeholder="Colegio Norte" value={formData.schoolName} onChange={(e) => handleChange('schoolName', e.target.value)} />
              </div>
            </>
          )}

          {formData.regRole === 'parent' && (
            <>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" required placeholder="+34600000002" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Preferred Payment Method</label>
                <select value={formData.preferredPaymentMethod} onChange={(e) => handleChange('preferredPaymentMethod', e.target.value)} className="form-select">
                  <option value="TRANSFER">Bank Transfer</option>
                  <option value="CARD">Credit / Debit Card</option>
                </select>
              </div>
            </>
          )}

          <button type="submit" className="cta-button full-width">Complete Registration</button>
        </form>

        <Link to="/login" className="link-button">Already have an account? Sign In</Link>
      </div>
    </div>
  );
}