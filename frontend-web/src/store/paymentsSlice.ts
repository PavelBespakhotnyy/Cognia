import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { mockPayments } from '../mocks/payments.mock';
import type { Payment, PaymentStatus } from '../mocks/payments.mock';

interface PaymentsState {
  payments: Payment[];
}

const initialState: PaymentsState = {
  payments: mockPayments,
};

const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {
    markAsPaid: (state, action: PayloadAction<string>) => {
      const payment = state.payments.find((p) => p.id === action.payload);
      if (payment) payment.status = 'PAID';
    },
    addPayment: (state, action: PayloadAction<Payment>) => {
      state.payments.unshift(action.payload);
    },
    deletePayment: (state, action: PayloadAction<string>) => {
      state.payments = state.payments.filter((p) => p.id !== action.payload);
    },
  },
});

export const { markAsPaid, addPayment, deletePayment } = paymentsSlice.actions;
export default paymentsSlice.reducer;