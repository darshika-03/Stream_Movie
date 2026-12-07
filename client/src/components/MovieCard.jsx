export default function MovieCard({ movie, imageBase, onSelect }) {
  const title = movie.title || movie.original_title || "Untitled";
  const poster = movie.poster_path
    ? `${imageBase}${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Poster";

  return (
    <article
      className="movie-card"
      tabIndex="0"
      onClick={() => onSelect(movie)}
      onKeyDown={(event) => {
        if (event.key === "Enter") onSelect(movie);
      }}
    >
      <div className="poster">
        <img src={poster} alt={`${title} poster`} loading="lazy" />
        <span className="rating">
          ★ {Number(movie.vote_average || 0).toFixed(1)}
        </span>
      </div>

      <div className="card-content">
        <h3>{title}</h3>

        <p className="release">
          {movie.release_date || "Release date unavailable"}
        </p>

        <p className="overview">
          {movie.overview || "No overview available."}
        </p>

        <button
          onClick={(event) => {
            event.stopPropagation();
            onSelect(movie);
          }}
        >
          View Details
        </button>
      </div>
    </article>
  );
}