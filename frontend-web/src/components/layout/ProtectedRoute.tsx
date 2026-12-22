import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import type { RootState } from '../../store';

interface ProtectedRouteProps {
  children: React.ReactElement;
  onlyUnAuth?: boolean; // If true — the route is for unauthorized users only.
}

export function ProtectedRoute({ children, onlyUnAuth = false }: ProtectedRouteProps) {
  const { user, isAuthChecked, isLoading } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  // 1. While the token is being checked (on page load) — show loading
  if (!isAuthChecked || isLoading) {
    return (
      <div className="sub-view">
        <div className="sub-view-card">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // 2. Protected route, but user is not authorized → redirect to /login
  if (!onlyUnAuth && !user) {
    return <Navigate replace to="/login" state={{ from: location }} />;
  }

  // 3. Route only for unauthorized users, but user is already authorized → redirect
  if (onlyUnAuth && user) {
    const from = location.state?.from?.pathname || '/dashboard';
    return <Navigate replace to={from} />;
  }

  // 4. Everything is ok — show the child component
  return children;
}