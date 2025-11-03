import { Form } from 'react-bootstrap';
import Tabs from './Tabs';
import RegistrationStepOne from './RegistrationStepOne';
import { useDispatch, useSelector } from 'react-redux';
import RegistrationStepTwo from './RegistrationStepTwo';
import RegistrationStepFinal from './RegistrationStepFinal';
import { fetchData } from '../store/thunks/registrationThunks';

const Registration = () => {
  const { step, formData } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(fetchData(formData));
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Tabs />
      {step === 1 && <RegistrationStepOne />}
      {step === 2 && <RegistrationStepTwo />}
      {step === 3 && <RegistrationStepFinal />}
    </Form>
  );
};

export default Registration;
