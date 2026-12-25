import { configureStore } from '@reduxjs/toolkit';
import registerReducer from './registerSlice'; // Importing what we have created
import authReducer from './authSlice';
import classesReducer from './classesSlice';
import libraryReducer from './librarySlice';
import paymentsReducer from './paymentsSlice';

export const store = configureStore({
  reducer: {
    // Add our slice. Now the global state will have a "register" branch
    register: registerReducer,
    auth: authReducer,
    classes: classesReducer,
    library: libraryReducer,
    payments: paymentsReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;