import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

const AddComment = ({ elementId, onCommentChange }) => {
  const [comment, setComment] = useState("");
  const [rate, setRate] = useState("1");
  const [isSent, setIsSent] = useState(false);
  const [errore, setErrore] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrore(null);
    setIsSent(false);

    const nuovaRecensione = {
      comment,
      rate,
      elementId,
    };

    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuovaRecensione),
      });

      if (!response.ok) {
        throw new Error("Errore durante l'invio della recensione");
      }

      setComment("");
      setRate("1");
      setIsSent(true);
      onCommentChange();
    } catch (err) {
      setErrore(err.message);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      {/* Campo di testo per la recensione */}
      <Form.Group className="mb-3">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          type="text"
          placeholder="Inserisci qui il testo"
          className="bg-dark text-light border-secondary"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </Form.Group>

      {/* Selettore numerico per la valutazione da 1 a 5 */}
      <Form.Group className="mb-3">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select
          className="bg-dark text-light border-secondary"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </Form.Select>
      </Form.Group>

      {/* Pulsante di invio */}
      <Button variant="primary" type="submit">
        Invia
      </Button>

      {/* Messaggio verde di avvenuto invio */}
      {isSent && (
        <Alert variant="success" className="mt-3 mb-0">
          Recensione inviata!
        </Alert>
      )}

      {/* Eventuale messaggio di errore */}
      {errore && (
        <Alert variant="danger" className="mt-3 mb-0">
          {errore}
        </Alert>
      )}
    </Form>
  );
};

export default AddComment;
