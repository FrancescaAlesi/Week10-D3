import { useState, useEffect } from "react";
import { Row } from "react-bootstrap";
import { omdbUrl, checkOmdb } from "../config";
import SingleMovie from "./SingleMovie";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

const MovieGallery = ({
  titolo,
  query,
  type,
  year,
  myList,
  onToggleFavorite,
}) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errore, setErrore] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovies = async () => {
      setIsLoading(true);
      setErrore(null);

      const params = { s: query };
      if (type) params.type = type;
      if (year) params.y = year;

      try {
        const response = await fetch(omdbUrl(params), {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await checkOmdb(await response.json());
        setMovies(data.Search.slice(0, 6));
      } catch (err) {
        if (err.name !== "AbortError") setErrore(err.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };
    fetchMovies();
    return () => controller.abort();
  }, [query, type, year]);

  return (
    <section className="mb-4">
      {/* Titolo della galleria */}
      <h4 className="mb-3 fw-semibold">{titolo}</h4>

      {/* Spinner di caricamento */}
      {isLoading && <Loading />}

      {/* Alert in caso di errore */}
      {errore && <ErrorAlert messaggio={errore} />}

      {/* Griglia responsive */}
      {!isLoading && !errore && (
        <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-2">
          {movies.map((movie) => (
            <SingleMovie
              key={movie.imdbID}
              movie={movie}
              isFavorite={myList?.some((m) => m.imdbID === movie.imdbID)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </Row>
      )}
    </section>
  );
};

export default MovieGallery;
