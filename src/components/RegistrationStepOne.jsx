import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux';
import { handleChangeInputs, nextStep } from '../store/slices/registrationSlice';
import { validateInputs } from '../utils/validateInputs';
import { useEffect } from 'react';
import { dropwdownFetch } from '../store/thunks/dropwdownFetch';

const RegistrationStepOne = () => {
  const dispatch = useDispatch();
  const { formData, step, agree, selectOption, error, dropDownDataStatus, dropDownData } =
    useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(dropwdownFetch());
  }, [dispatch]);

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

  return (
    <>
      <Form.Group className="mb-3 mt-3">
        <Form.Label>First Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter firstName"
          className={`${error.firstName ? 'error' : ''}`}
          name="firstName"
          value={formData.firstName}
          onChange={handleChage}
        />
        {error.firstName && <Form.Text className="text-error">{error.firstName}</Form.Text>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Last Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Last Name"
          className={`${error.lastName ? 'error' : ''}`}
          name="lastName"
          value={formData.lastName}
          onChange={handleChage}
        />
      </Form.Group>
      {error.lastName && <Form.Text className="text-error">{error.lastName}</Form.Text>}
      <Form.Select
        aria-label="Default select example"
        className="mb-3"
        name="selectOption"
        value={selectOption}
        onChange={(e) =>
          dispatch(handleChangeInputs({ name: 'selectOption', value: e.target.value }))
        }>
        <option>Open this select menu</option>
        {dropDownDataStatus === 'loading' && <option>loading...</option>}
        {dropDownData.map((item) => {
          <option value={item.name} key={item.id}>
            {item.name}
          </option>;
        })}
      </Form.Select>
      {error.selectOption && <Form.Text className="text-error">{error.selectOption}</Form.Text>}
      <Button variant="primary" type="button" onClick={handleNext}>
        Next
      </Button>
    </>
  );
};

export default RegistrationStepOne;
