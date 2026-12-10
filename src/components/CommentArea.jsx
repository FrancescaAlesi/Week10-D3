import { useState, useEffect, useCallback } from "react";
import { COMMENTS_URL, authHeaders } from "../config";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

const CommentArea = ({ elementId }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errore, setErrore] = useState(null);

  const fetchComments = useCallback(
    async (signal) => {
      setIsLoading(true);
      setErrore(null);

      try {
        const response = await fetch(COMMENTS_URL + elementId, {
          headers: authHeaders(),
          signal,
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        setComments(data);
      } catch (err) {
        if (err.name !== "AbortError") setErrore(err.message);
      } finally {
        if (!signal.aborted) setIsLoading(false);
      }
    },
    [elementId],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchComments(controller.signal);
    return () => controller.abort();
  }, [fetchComments]);

  return (
    <div>
      {/* Form per aggiungere una nuova recensione */}
      <AddComment
        elementId={elementId}
        onCommentChange={() => fetchComments()}
      />

      {/* Spinner durante il caricamento dei commenti */}
      {isLoading && <Loading />}

      {/* Alert in caso di errore nel recupero dei commenti */}
      {errore && <ErrorAlert messaggio={errore} />}

      {/* Lista delle recensioni esistenti */}
      {!isLoading && !errore && (
        <CommentList comments={comments} onCommentChange={() => fetchComments()} />
      )}
    </div>
  );
};

export default CommentArea;