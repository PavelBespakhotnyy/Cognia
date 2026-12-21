import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { loginUserApi } from '../utils/api';
import { setCookie, getCookie, deleteCookie } from '../utils/cookies';

interface User {
  id: string;
  email: string;
  role: 'TUTOR' | 'STUDENT' | 'PARENT';
  firstName: string;
  lastName: string;
}

interface AuthState {
  user: User | null;
  isAuthChecked: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthChecked: false,
  isLoading: false,
  error: null,
};

// Asynchronous thunk for login
export const loginUser = createAsyncThunk<
  User,
  { email: string; password: string },
  { rejectValue: string }
>('auth/loginUser', async ({ email, password }, { rejectWithValue }) => {
  try {
    const data = await loginUserApi({ email, password });
    if (!data.success) {
      return rejectWithValue('Invalid credentials');
    }
    setCookie('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    return data.user;
  } catch (err: any) {
    return rejectWithValue(err?.message || 'Login failed');
  }
});

// Check authentication when the app loads
export const checkUserAuth = createAsyncThunk<User | null>(
  'auth/checkUserAuth',
  async (_, { rejectWithValue }) => {
    const token = getCookie('accessToken');
    if (!token) return null;

    try {
      // While the backend is not ready, we mock the response:
      // const user = await request<User>('/api/auth/user', {
      //   headers: { Authorization: `Bearer ${token}` },
      // });
      // return user;

      // Mock response for development:
      return {
        id: 'mock-1',
        email: 'tutor@cognia.dev',
        role: 'TUTOR',
        firstName: 'Anna',
        lastName: 'Garcia',
      };
    } catch (err: any) {
      deleteCookie('accessToken');
      return rejectWithValue(err?.message || 'Auth check failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authChecked: (state) => {
      state.isAuthChecked = true;
    },
    logout: (state) => {
      state.user = null;
      deleteCookie('accessToken');
      localStorage.removeItem('refreshToken');
    },
  },
  extraReducers: (builder) => {
    builder
      // loginUser
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // checkUserAuth
      .addCase(checkUserAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkUserAuth.fulfilled, (state, action: PayloadAction<User | null>) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(checkUserAuth.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthChecked = true;
      });
  },
});

export const { authChecked, logout } = authSlice.actions;
export default authSlice.reducer;