import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import logoImg from '../../assets/logo-color.png';
import './PrivateHeader.css';

export function PrivateHeader() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="private-header">
      <Link to="/dashboard" className="private-header-brand">
        <img src={logoImg} alt="Cognia Logo" className="private-header-logo-img" />
        <span className="private-header-logo">Cognia</span>
      </Link>

      <div className="private-header-user">
        <div className="private-header-user-info">
          <span className="private-header-user-name">
            {user?.firstName} {user?.lastName}
          </span>
          <span className="private-header-user-role">{user?.role}</span>
        </div>
        <div className="private-header-avatar">
          {(user?.firstName?.[0] || 'T').toUpperCase()}
        </div>
        <button onClick={handleLogout} className="private-header-logout">
          Log out
        </button>
      </div>
    </header>
  );
}