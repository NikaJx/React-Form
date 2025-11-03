import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { useDispatch, useSelector } from 'react-redux';
import { prevStep } from '../store/slices/registrationSlice';

const RegistrationStepFinal = () => {
  const { formData } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <>
      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{formData.firstName}</td>
            <td>{formData.lastName}</td>
            <td>{formData.email}</td>
          </tr>
        </tbody>
      </Table>
      <div className="buttons">
        <Button variant="primary" type="button" onClick={() => dispatch(prevStep())}>
          Prev
        </Button>
        <Button variant="primary" type="submit">
          Send
        </Button>
      </div>
    </>
  );
};

export default RegistrationStepFinal;
