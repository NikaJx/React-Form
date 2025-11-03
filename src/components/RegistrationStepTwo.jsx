import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux';
import {
  handleChangeInputs,
  nextStep,
  prevStep,
  setAgree,
} from '../store/slices/registrationSlice';
import { validateInputs } from '../utils/validateInputs';

const RegistrationStepTwo = () => {
  const dispatch = useDispatch();
  const { formData, step, agree, selectOption, error } = useSelector((state) => state.auth);

  const handleChage = (e) => {
    dispatch(handleChangeInputs({ name: e.target.name, value: e.target.value }));
  };

  const handleNext = () => {
    const isValid = validateInputs(step, formData, selectOption, agree, dispatch);
    console.log(isValid);

    if (isValid) {
      dispatch(nextStep());
    }
  };

  const handleCheckbox = (e) => {
    dispatch(setAgree(e.target.checked));
  };

  return (
    <>
      <Form.Group className="mb-3 mt-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="Enter email"
          className={`${error.email ? 'error' : ''}`}
          name="email"
          value={formData.email}
          onChange={handleChage}
        />
        {error.email && <Form.Text className="text-error">{error.email}</Form.Text>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Last password"
          className={`${error.password ? 'error' : ''}`}
          name="password"
          value={formData.password}
          onChange={handleChage}
        />
      </Form.Group>
      {error.password && <Form.Text className="text-error">{error.password}</Form.Text>}

      <Form.Group className="mb-3">
        <Form.Check
          type="checkbox"
          label="I agree to the terms and conditions"
          value={agree}
          onChange={handleCheckbox}
        />
      </Form.Group>
      {error.agree && <Form.Text className="text-error">{error.agree}</Form.Text>}

      <div className="buttons">
        <Button variant="primary" type="button" onClick={() => dispatch(prevStep())}>
          Prev
        </Button>
        <Button variant="primary" type="button" onClick={handleNext}>
          Next
        </Button>
      </div>
    </>
  );
};

export default RegistrationStepTwo;
