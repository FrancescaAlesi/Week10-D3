import { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import { Routes, Route } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Navigation from "./components/fixedComponents/Navigation";
import Footer from "./components/fixedComponents/Footer";
import GenresToolbar from "./components/GenresToolbar";
import MovieGallery from "./components/MovieGallery";
import SingleMovie from "./components/SingleMovie";
import MovieDetailPage from "./pages/MovieDetailPage";
import NotFound from "./pages/NotFound";
import { GALLERIE_HOME, GALLERIE_SERIES, GALLERIE_MOVIES } from "./gallerie";

const App = () => {
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [myList, setMyList] = useState(
    () => JSON.parse(localStorage.getItem("netflix_my_list")) || [],
  );

  useEffect(() => {
    localStorage.setItem("netflix_my_list", JSON.stringify(myList));
  }, [myList]);

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    setSelectedGenre("");
  };

  const handleReset = () => {
    setQuery("");
    setSelectedGenre("");
  };

  const handleSelectGenre = (genre) => {
    setSelectedGenre(genre);
    setQuery("");
  };

  const handleToggleFavorite = (movie) => {
    setMyList((prev) => {
      const esiste = prev.some((m) => m.imdbID === movie.imdbID);
      return esiste
        ? prev.filter((m) => m.imdbID !== movie.imdbID)
        : [...prev, movie];
    });
  };

  const renderCatalogo = (titolo, omdbType, listaGallerie) => (
    <Container fluid className="px-4 pt-3">
      <GenresToolbar
        titolo={titolo}
        selectedGenre={selectedGenre}
        onSelectGenre={handleSelectGenre}
      />
      {query ? (
        <MovieGallery
          key={`${query}-${omdbType}`}
          titolo={`Risultati per "${query}"`}
          query={query}
          type={omdbType}
          myList={myList}
          onToggleFavorite={handleToggleFavorite}
        />
      ) : selectedGenre ? (
        <MovieGallery
          key={`${selectedGenre}-${omdbType}`}
          titolo={`Genere: ${selectedGenre.toUpperCase()}`}
          query={selectedGenre}
          type={omdbType}
          myList={myList}
          onToggleFavorite={handleToggleFavorite}
        />
      ) : (
        listaGallerie.map((g) => (
          <MovieGallery
            key={`${g.query}-${omdbType}`}
            titolo={g.titolo}
            query={g.query}
            type={omdbType}
            myList={myList}
            onToggleFavorite={handleToggleFavorite}
          />
        ))
      )}
    </Container>
  );

  return (
    <>
      {/* Navbar superiore con i 5 link funzionanti */}
      <Navigation
        myListCount={myList.length}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <Routes>
        {/* Rotte statiche */}
        <Route path="/" element={renderCatalogo("Home", "", GALLERIE_HOME)} />
        <Route
          path="/tv-shows"
          element={renderCatalogo("Tv-shows", "series", GALLERIE_SERIES)}
        />
        <Route path="/movies" element={renderCatalogo("Movies", "series", GALLERIE_MOVIES)} />
        <Route
          path="/my-list"
          element={
            <Container fluid className="px-4 pt-3">
              <h2 className="fw-bold mb-4">My List</h2>
              {myList.length === 0 ? (
                <p className="text-secondary">
                  La tua lista è vuota. Apri i dettagli di un film e clicca sul
                  cuoricino per salvarlo qui!
                </p>
              ) : (
                <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-2">
                  {myList.map((movie) => (
                    <SingleMovie
                      key={movie.imdbID}
                      movie={movie}
                      isFavorite={true}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </Row>
              )}
            </Container>
          }
        />

        {/* Rotta dinamica */}
        <Route
          path="/detail/:movieId"
          element={
            <MovieDetailPage
              myList={myList}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />

        {/* Rotta 404 (es. /recently-added) */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default App;
