import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from "react-icons/fa";
import Stars from "./Stars.jsx";
import Poster from "./Poster.jsx";

// mode: "all" | "favorites" | "watchlist"
export default function MovieList({ movies, mode = "all", toggleFavorite, toggleWatchlist }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("none");
  const [ratingFilter, setRatingFilter] = useState("all");

  const heading =
    mode === "favorites" ? "Favorite Movies" : mode === "watchlist" ? "Watch Later" : "Movie List";

  let visible = movies.filter((m) =>
    mode === "favorites" ? m.favorite : mode === "watchlist" ? m.watchLater : true
  );

  visible = visible.filter((m) => m.title.toLowerCase().includes(query.trim().toLowerCase()));
  if (ratingFilter !== "all") visible = visible.filter((m) => m.rating === Number(ratingFilter));

  visible = [...visible].sort((a, b) => {
    switch (sort) {
      case "title-asc": return a.title.localeCompare(b.title);
      case "title-desc": return b.title.localeCompare(a.title);
      case "rating-desc": return b.rating - a.rating;
      case "rating-asc": return a.rating - b.rating;
      default: return 0;
    }
  });

  const emptyText =
    mode === "favorites"
      ? "No favorites yet. Tap the heart on a movie to add it here."
      : mode === "watchlist"
      ? "Your watchlist is empty. Tap the bookmark on a movie to save it for later."
      : "No movies match your search.";

  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <h2 className="app-title">{heading}</h2>

      <div className="row g-2 mb-3">
        <div className="col-12 col-md-6">
          <input
            className="form-control form-control-sm"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select form-select-sm" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="none">Sort: Default</option>
            <option value="title-asc">Title A → Z</option>
            <option value="title-desc">Title Z → A</option>
            <option value="rating-desc">Rating high → low</option>
            <option value="rating-asc">Rating low → high</option>
          </select>
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select form-select-sm" value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
            <option value="all">All ratings</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} star{n > 1 && "s"} only</option>
            ))}
          </select>
        </div>
      </div>

      <div className="movie-panel">
        {visible.length === 0 && <p className="p-3 m-0 label-red">{emptyText}</p>}
        {visible.map((m) => (
          <div className="movie-row" key={m.id}>
            <div className="d-flex align-items-center gap-2">
              <Poster src={m.poster} title={m.title} />
              <Link className="movie-link" to={`/movie/${m.id}`}>{m.title}</Link>
            </div>
            <div className="d-flex align-items-center gap-2">
              <button className="icon-btn" onClick={() => toggleFavorite(m.id)} aria-label="Toggle favorite">
                {m.favorite ? <FaHeart className="heart-on" /> : <FaRegHeart className="heart-off" />}
              </button>
              <button className="icon-btn" onClick={() => toggleWatchlist(m.id)} aria-label="Toggle watch later">
                {m.watchLater ? <FaBookmark className="watch-on" /> : <FaRegBookmark className="heart-off" />}
              </button>
              <Stars rating={m.rating} />
            </div>
          </div>
        ))}
      </div>

      {mode === "all" && (
        <div className="text-center mt-4">
          <Link to="/add-movie" className="btn btn-sm btn-yellow">Add New Movie</Link>
        </div>
      )}
    </div>
  );
}
