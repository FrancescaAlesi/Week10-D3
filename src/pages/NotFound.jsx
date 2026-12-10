import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container className="text-center my-5 py-5">
      <h2 className="fw-bold mb-2">Pagina non trovata</h2>
      <p className="text-secondary mb-4">
        L'indirizzo non corrisponde a nessuna pagina.
      </p>
      <Button variant="danger" onClick={() => navigate("/")}>
        Torna alla home
      </Button>
    </Container>
  );
};

export default NotFound;