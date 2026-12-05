import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from "react-icons/fa";
import Stars from "./Stars.jsx";
import MovieForm from "./MovieForm.jsx";
import Poster from "./Poster.jsx";

export default function MovieDetails({ movies, updateMovie, deleteMovie, toggleFavorite, toggleWatchlist }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    return (
      <div className="container" style={{ maxWidth: 820 }}>
        <p className="label-red">Movie not found.</p>
        <button className="btn btn-sm btn-dark" onClick={() => navigate("/")}>Back</button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Delete "${movie.title}"? This can't be undone.`)) {
      deleteMovie(movie.id);
      navigate("/");
    }
  };

  if (editing) {
    return (
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="card">
          <div className="card-body">
            <h2 className="app-title">Edit Movie</h2>
            <MovieForm
              initial={movie}
              submitLabel="Save Changes"
              onSubmit={(data) => { updateMovie(movie.id, data); setEditing(false); }}
              onBack={() => setEditing(false)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <div className="movie-panel p-3">
        <h2 className="app-title">{movie.title}</h2>
        <div className="row g-3 align-items-start">
          <div className="col-12 col-md-4 text-center">
            <Poster src={movie.poster} title={movie.title} size="lg" />
          </div>
          <div className="col">
            <p className="details-desc">{movie.description}</p>
            <div className="d-flex align-items-center gap-3 mb-3">
              <Stars rating={movie.rating} />
              <button className="icon-btn" onClick={() => toggleFavorite(movie.id)} aria-label="Toggle favorite">
                {movie.favorite ? <FaHeart className="heart-on" size={20} /> : <FaRegHeart className="heart-off" size={20} />}
              </button>
              <button className="icon-btn" onClick={() => toggleWatchlist(movie.id)} aria-label="Toggle watch later">
                {movie.watchLater ? <FaBookmark className="watch-on" size={20} /> : <FaRegBookmark className="heart-off" size={20} />}
              </button>
            </div>
          </div>
        </div>
        <div className="d-flex gap-1 mt-2">
          <button className="btn btn-sm btn-yellow" onClick={() => setEditing(true)}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={handleDelete}>Delete</button>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    </div>
  );
}
