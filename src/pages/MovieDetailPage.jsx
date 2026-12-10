import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { Container, Row, Col, Button, Nav } from "react-bootstrap";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { omdbUrl, checkOmdb } from "../config";
import CommentArea from "../components/CommentArea";
import Loading from "../components/Loading";
import ErrorAlert from "../components/ErrorAlert";
import MovieTrailer from "../components/MovieTrailer";

const MovieDetailPage = ({ myList, onToggleFavorite }) => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errore, setErrore] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchDetails = async () => {
      setIsLoading(true);
      setErrore(null);
      setShowTrailer(false);

      try {
        const response = await fetch(omdbUrl({ i: movieId, plot: "full" }), {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await checkOmdb(await response.json());
        setDetails(data);
      } catch (err) {
        if (err.name !== "AbortError") setErrore(err.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };
    fetchDetails();
    return () => controller.abort();
  }, [movieId]);

  if (isLoading) return <Loading />;
  if (errore) return <ErrorAlert messaggio={errore} />;
  if (!details) return null;

  const isFavorite = myList?.some((m) => m.imdbID === details.imdbID);
  const imgSrc =
    details.Poster && details.Poster !== "N/A"
      ? details.Poster
      : "https://placehold.co/300x450/1f1f1f/ffffff?text=No+Poster";

  return (
    <Container fluid className="px-4 pt-3">
      <Button
        variant="outline-secondary"
        size="sm"
        className="mb-4 text-light"
        onClick={() => navigate(-1)}
      >
        ← Indietro
      </Button>

      <Row className="g-4">
        {/* Colonna 1: Locandina */}
        <Col xs={12} md={3}>
          <img
            src={imgSrc}
            alt={details.Title}
            className="img-fluid rounded shadow w-100"
          />
        </Col>

        {/* Colonna 2: Info e Trailer */}
        <Col xs={12} md={5}>
          <div className="d-flex justify-content-between align-items-start gap-2">
            <h2 className="fw-bold mb-1">{details.Title}</h2>
            <Button
              variant="link"
              className="p-0 text-decoration-none fs-4"
              title={isFavorite ? "Rimuovi da My List" : "Aggiungi a My List"}
              onClick={() =>
                onToggleFavorite({
                  imdbID: details.imdbID,
                  Title: details.Title,
                  Year: details.Year,
                  Poster: details.Poster,
                })
              }
            >
              {isFavorite ? (
                <FaHeart className="text-danger" />
              ) : (
                <FaRegHeart className="text-light" />
              )}
            </Button>
          </div>

          <p className="text-secondary small mb-3">
            {details.Year} · {details.Runtime} · {details.Genre}
          </p>

          <Nav className="netflix-tabs mb-3">
            <Nav.Item>
              <Nav.Link
                as="button"
                type="button"
                active={!showTrailer}
                onClick={() => setShowTrailer(false)}
              >
                Trama e Cast
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                as="button"
                type="button"
                active={showTrailer}
                onClick={() => setShowTrailer(true)}
              >
                Trailer
              </Nav.Link>
            </Nav.Item>
          </Nav>

          {!showTrailer ? (
            <>
              <p className="text-light mb-3">{details.Plot}</p>
              <p className="text-secondary small mb-0">
                <strong className="text-light">Regia:</strong>{" "}
                {details.Director} ·{" "}
                <strong className="text-light">Cast:</strong> {details.Actors}
              </p>
            </>
          ) : (
            <MovieTrailer title={details.Title} year={details.Year} />
          )}
        </Col>

        {/* Colonna 3: Recensioni */}
        <Col xs={12} md={4}>
          <h4 className="fw-bold mb-3">Recensioni</h4>
          <CommentArea elementId={movieId} />
        </Col>
      </Row>
    </Container>
  );
};

export default MovieDetailPage;