import { useState } from "react";

// Shared form for adding and editing (edit prefills with `initial`).
export default function MovieForm({ initial, submitLabel, onSubmit, onBack }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [rating, setRating] = useState(initial?.rating ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [poster, setPoster] = useState(initial?.poster ?? "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const r = Number(rating);
    if (!title.trim()) return setError("Title is required.");
    if (!Number.isInteger(r) || r < 1 || r > 5) return setError("Rating must be a whole number from 1 to 5.");
    if (!description.trim()) return setError("Description is required.");
    onSubmit({ title: title.trim(), rating: r, description: description.trim(), poster: poster.trim() });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger py-2">{error}</div>}

      <label className="label-red mt-2">Title</label>
      <input className="form-control mb-3" value={title} onChange={(e) => setTitle(e.target.value)} />

      <label className="label-red">Rating (1–5)</label>
      <input type="number" min="1" max="5" className="form-control mb-3" value={rating} onChange={(e) => setRating(e.target.value)} />

      <label className="label-red">Description</label>
      <textarea rows="3" className="form-control mb-3" value={description} onChange={(e) => setDescription(e.target.value)} />

      <label className="label-red">Poster URL (optional)</label>
      <input className="form-control mb-3" placeholder="https://..." value={poster} onChange={(e) => setPoster(e.target.value)} />

      <div className="d-flex gap-1">
        <button type="submit" className="btn btn-sm btn-yellow">{submitLabel}</button>
        <button type="button" className="btn btn-sm btn-dark" onClick={onBack}>Back</button>
      </div>
    </form>
  );
}
