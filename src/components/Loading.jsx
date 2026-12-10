import { Spinner } from "react-bootstrap";

const Loading = () => {
    return (
      <div className="text-center my-3">
        <Spinner animation="border" variant="danger" role="status">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </div>
    );
}

export default Loading;