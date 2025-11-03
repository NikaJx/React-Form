import { createAsyncThunk } from '@reduxjs/toolkit';

export const dropwdownFetch = createAsyncThunk(
  'auth/dropwdownFetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch('');

      if (!res.ok) {
        throw new Error('Dropwdonw error');
      }

      return await res.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
