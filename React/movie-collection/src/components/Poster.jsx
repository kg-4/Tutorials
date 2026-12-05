import { useState } from "react";

// Shows the poster image. If there is no URL, or it fails to load,
// a simple placeholder with the movie's first letter is shown instead.
export default function Poster({ src, title, size = "sm" }) {
  const [failed, setFailed] = useState(false);
  const cls = size === "lg" ? "poster-lg" : "thumb";

  if (!src || failed) {
    return (
      <div className={`${cls} poster-fallback`} aria-label={`${title} (no poster)`}>
        {title?.charAt(0).toUpperCase()}
      </div>
    );
  }
  return <img className={cls} src={src} alt={`${title} poster`} onError={() => setFailed(true)} />;
}
