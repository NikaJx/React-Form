import { createSlice } from '@reduxjs/toolkit';
import { fetchData } from '../thunks/registrationThunks';
import { dropwdownFetch } from '../thunks/dropwdownFetch';

const registrationSlice = createSlice({
  name: 'auth',
  initialState: {
    step: 1,
    formData: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
    selectOption: '',
    dropDownData: [],
    agree: false,
    status: '',
    dropDownDataStatus: '',
    error: {},
  },
  reducers: {
    handleChangeInputs: (state, { payload }) => {
      const { name, value } = payload;
      if (name in state.formData) {
        state.formData[name] = value;
      } else if (name === 'selectOption') {
        state.selectOption = value;
      }
      state.error[name] = '';
    },
    nextStep: (state) => {
      if (state.step < 3) state.step++;
    },
    prevStep: (state) => {
      if (state.step > 1) state.step--;
    },
    setError: (state, { payload }) => {
      state.error = payload;
    },
    setAgree: (state, { payload }) => {
      state.agree = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchData.fulfilled, (state, { payload }) => {
        state.status = 'idle';
        state.formData = payload;
      })
      .addCase(fetchData.rejected, (state) => {
        state.status = 'rejected';
        state.error = 'error';
      })
      .addCase(dropwdownFetch.pending, (state) => {
        state.dropDownDataStatus = 'loading';
      })
      .addCase(dropwdownFetch.fulfilled, (state, { payload }) => {
        state.dropDownDataStatus = 'idle';
        state.dropDownData = payload;
      })
      .addCase(dropwdownFetch.rejected, (state) => {
        state.dropDownDataStatus = 'rejected';
        state.error = 'error';
      });
  },
});

export const { handleChangeInputs, nextStep, prevStep, setAgree, setError } =
  registrationSlice.actions;
export default registrationSlice.reducer;
