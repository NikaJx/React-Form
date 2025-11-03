import { setError } from '../store/slices/registrationSlice';

export const validateInputs = (step, formData, selectOption = '', agree = false, dispatch) => {
  const newErrors = {};

  if (step === 1) {
    if (!formData.firstName.trim()) newErrors.firstName = 'Enter firstName';
    if (!formData.lastName.trim()) newErrors.lastName = 'Enter lastName';
    // if (!selectOption) newErrors.selectOption = 'Enter select';
  }

  if (step === 2) {
    if (!formData.email.trim()) newErrors.email = 'enter email';
    if (!formData.password.trim()) newErrors.password = 'enter password';
    if (!agree) newErrors.agree = 'enter checkbox';
  }

  dispatch(setError(newErrors));
  return Object.keys(newErrors).length === 0;
};
