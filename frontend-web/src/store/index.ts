import { configureStore } from '@reduxjs/toolkit';
import registerReducer from './registerSlice'; // Importing what we have created

export const store = configureStore({
  reducer: {
    // Add our slice. Now the global state will have a "register" branch
    register: registerReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;