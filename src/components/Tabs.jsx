import Nav from 'react-bootstrap/Nav';
import { useSelector } from 'react-redux';

const Tabs = () => {
  const { step } = useSelector((state) => state.auth);

  return (
    <Nav variant="pills" defaultActiveKey="/home">
      <Nav.Item>
        <Nav.Link active={step === 1} href="/home">
          1
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link active={step === 2} eventKey="link-1">
          2
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link active={step === 3} eventKey="link-2">
          3
        </Nav.Link>
      </Nav.Item>
    </Nav>
  );
};

export default Tabs;
