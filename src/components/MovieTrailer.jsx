import { useState, useEffect } from "react";
import { youtubeTrailerUrl } from "../config";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";

const MovieTrailer = ({ title, year }) => {
  const [videoId, setVideoId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errore, setErrore] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchTrailer = async () => {
      setIsLoading(true);
      setErrore(null);

      try {
        const response = await fetch(
          youtubeTrailerUrl(`${title} ${year} official trailer`),
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Errore YouTube API (HTTP ${response.status})`);
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {
          setVideoId(data.items[0].id.videoId);
        } else {
          throw new Error("Nessun trailer trovato per questo titolo.");
        }
      } catch (err) {
        if (err.name !== "AbortError") setErrore(err.message);
      } finally {
        if (!signal.aborted) setIsLoading(false);
      }
    };

    fetchTrailer();
    return () => controller.abort();
  }, [title, year]);

  if (isLoading) return <Loading />;
  if (errore) return <ErrorAlert messaggio={errore} />;
  if (!videoId) return null;

  return (
    <div className="ratio ratio-16x9 rounded overflow-hidden shadow">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={`${title} (${year}) Trailer`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export default MovieTrailer;