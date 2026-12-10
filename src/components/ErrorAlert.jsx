import { Alert } from "react-bootstrap";

const ErrorAlert = ({ messaggio }) => {
    return (
      <Alert variant="danger" className="my-2">
        {messaggio}
      </Alert>
    );
}

export default ErrorAlert;