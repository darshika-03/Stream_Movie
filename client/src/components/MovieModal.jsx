export default function MovieModal({ movie, imageBase, onClose }) {
  const title = movie.title || movie.original_title || "Untitled";

  const poster = movie.poster_path
    ? `${imageBase}${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Poster";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close" onClick={onClose}>
          ×
        </button>

        <img src={poster} alt={`${title} poster`} />

        <div className="modal-info">
          <p className="eyebrow">MOVIE DETAILS</p>
          <h2>{title}</h2>

          <div className="meta">
            <span>★ {Number(movie.vote_average || 0).toFixed(1)}</span>
            <span>{movie.release_date || "N/A"}</span>
            <span>{movie.original_language?.toUpperCase() || "N/A"}</span>
          </div>

          <p>{movie.overview || "No overview available."}</p>
        </div>
      </div>
    </div>
  );
}