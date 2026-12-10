import { ListGroup, Badge, Button } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

const SingleComment = ({ comment, onCommentChange }) => {
  const deleteComment = async () => {
    try {
      const response = await fetch(COMMENTS_URL + comment._id, {
        method: "DELETE",
        headers: authHeaders(),
      });

      if (!response.ok) {
        throw new Error("Errore durante la cancellazione della recensione");
      }
      onCommentChange();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <ListGroup.Item className="bg-black text-light border-secondary d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-2">
        {/* Bedge giallo con valutazione */}
        <Badge bg="warning" text="dark">
          {comment.rate}
        </Badge>
        <span>{comment.comment}</span>
      </div>

      {/* Pulsante per eliminare la recensione */}
      <Button variant="outline-danger" size="sm" onClick={deleteComment}>
        Elimina
      </Button>
    </ListGroup.Item>
  );
};

export default SingleComment;
