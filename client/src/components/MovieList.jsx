import MovieCard from "./MovieCard";

export default function MovieList({ movies, imageBase, onSelect }) {
  if (!movies.length) {
    return (
      <div className="empty">
        <h2>No movies found</h2>
        <p>Try a different movie name.</p>
      </div>
    );
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          imageBase={imageBase}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}