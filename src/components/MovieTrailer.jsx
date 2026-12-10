import { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import { FaYoutube } from "react-icons/fa";
import { youtubeTrailerUrl } from "../config";
import Loading from "./Loading";

function MovieTrailer({ title, year }) {
  const [videoId, setVideoId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errore, setErrore] = useState(null);

  const searchQuery = encodeURIComponent(`${title} ${year} official trailer`);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchTrailer = async () => {
      setIsLoading(true);
      setErrore(null);
      setVideoId(null);

      try {
        const response = await fetch(
          youtubeTrailerUrl(`${title} ${year} official trailer`),
          { signal: controller.signal },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error?.message ||
              `Errore YouTube API (HTTP ${response.status})`,
          );
        }

        if (isMounted) {
          if (data.items && data.items.length > 0) {
            setVideoId(data.items[0].id.videoId);
          } else {
            throw new Error("Nessun trailer trovato per questo titolo.");
          }
        }
      } catch (err) {
        if (isMounted && err.name !== "AbortError") {
          setErrore(err.message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchTrailer();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [title, year]);

  if (isLoading) return <Loading />;

  if (errore || !videoId) {
    return (
      <div className="p-4 bg-black rounded border border-secondary text-center">
        <p className="text-secondary small mb-3">
          {errore || "Impossibile incorporare il trailer direttamente."}
        </p>
        <Button
          as="a"
          href={`https://www.youtube.com/results?search_query=${searchQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          variant="danger"
          size="sm"
          className="d-inline-flex align-items-center gap-2"
        >
          <FaYoutube size={18} /> Guarda il trailer su YouTube
        </Button>
      </div>
    );
  }

  return (
    <div className="ratio ratio-16x9 rounded overflow-hidden shadow">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={`${title} (${year}) Trailer`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

export default MovieTrailer;
