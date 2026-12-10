import { ListGroup } from "react-bootstrap";
import SingleComment from "./SingleComment";

const CommentList = ({ comments, onCommentChange }) => {
  if (comments.length === 0) {
    return (
      <p className="text-secondary small mb-0">Nessuna recensione presente.</p>
    );
  }

  return (
    <ListGroup>
      {comments.map((comment) => (
        <SingleComment
          key={comment._id}
          comment={comment}
          onCommentChange={onCommentChange}
        />
      ))}
    </ListGroup>
  );
};

export default CommentList;
