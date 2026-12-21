import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// 1. We describe the types of data that we have in the form
export type Role = 'tutor' | 'student' | 'parent';

export interface RegisterFormState {
  regRole: Role;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  gradeLevel: string;
  schoolName: string;
  preferredPaymentMethod: string;
}

// 2. We set the initial state (the same as in your current useState)
const initialState: RegisterFormState = {
  regRole: 'tutor',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  gradeLevel: '',
  schoolName: '',
  preferredPaymentMethod: 'TRANSFER',
};

// 3. We create the slice
const registerSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    // Action for updating any form field.
    // We will pass the field name (field) and its new value (value).
    updateField: <K extends keyof RegisterFormState>(
      state: RegisterFormState,
      action: PayloadAction<{ field: K; value: RegisterFormState[K] }>
    ) => {
      state[action.payload.field] = action.payload.value;
    },
    // Action for resetting the form after successful registration
    resetForm: () => {
    return initialState; 
}
  },
});

// We export the actions
export const { updateField, resetForm } = registerSlice.actions;

// We export the reducer (by default)
export default registerSlice.reducer;