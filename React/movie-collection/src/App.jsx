import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import initialMovies from "./data.js";
import Navbar from "./components/Navbar.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovie from "./components/AddMovie.jsx";
import MovieDetails from "./components/MovieDetails.jsx";

const STORAGE_KEY = "movieList";

export default function App() {
  // movieList state, initialised from localStorage (falls back to data.js)
  const [movieList, setMovieList] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return initialMovies;
      // Older saved data has no posters: add them for the built-in movies
      return JSON.parse(saved).map((m) => {
        const def = initialMovies.find((d) => d.id === m.id);
        return !m.poster && def?.poster ? { ...m, poster: def.poster } : m;
      });
    } catch {
      return initialMovies;
    }
  });

  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  // Save movie list to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movieList));
  }, [movieList]);

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const addMovie = (movie) => setMovieList((list) => [...list, movie]);
  const updateMovie = (id, data) =>
    setMovieList((list) => list.map((m) => (m.id === id ? { ...m, ...data } : m)));
  const deleteMovie = (id) => setMovieList((list) => list.filter((m) => m.id !== id));
  const toggleFavorite = (id) =>
    setMovieList((list) => list.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m)));
  const toggleWatchlist = (id) =>
    setMovieList((list) => list.map((m) => (m.id === id ? { ...m, watchLater: !m.watchLater } : m)));

  const listProps = { movies: movieList, toggleFavorite, toggleWatchlist };

  return (
    <>
      <Navbar theme={theme} toggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      <Routes>
        <Route path="/" element={<MovieList {...listProps} mode="all" />} />
        <Route path="/favorites" element={<MovieList {...listProps} mode="favorites" />} />
        <Route path="/watchlist" element={<MovieList {...listProps} mode="watchlist" />} />
        <Route path="/add-movie" element={<AddMovie addMovie={addMovie} />} />
        <Route
          path="/movie/:id"
          element={
            <MovieDetails
              movies={movieList}
              updateMovie={updateMovie}
              deleteMovie={deleteMovie}
              toggleFavorite={toggleFavorite}
              toggleWatchlist={toggleWatchlist}
            />
          }
        />
      </Routes>
    </>
  );
}
