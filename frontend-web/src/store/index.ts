// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // Your redirectors will be here later, for example: auth: authReducer
  },
});

// Types for TypeScript (so that useSelector and useDispatch work in components)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;