import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { loginUser, checkUserAuth, logout } from '../store/authSlice';

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthChecked, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  return {
    user,
    isAuthChecked,
    isLoading,
    error,
    login: (email: string, password: string) => dispatch(loginUser({ email, password })),
    checkAuth: () => dispatch(checkUserAuth()),
    logout: () => dispatch(logout()),
  };
}