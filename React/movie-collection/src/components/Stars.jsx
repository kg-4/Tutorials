import { FaStar } from "react-icons/fa";

// 5-star display: filled stars are yellow, the rest are white.
export default function Stars({ rating }) {
  return (
    <span aria-label={`${rating} out of 5 stars`} style={{ whiteSpace: "nowrap" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <FaStar key={n} className={n <= rating ? "star-on" : "star-off"} />
      ))}
    </span>
  );
}
