import { useEffect, useMemo, useState } from "react";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";

export default function App() {
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("release");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const loadMovies = async () => {
    try {
      setLoading(true);
      setError("");

      // React -> Express -> TMDB Collection Details API
      const response = await fetch("/api/collection");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch TMDB collection");
      }

      setCollection(data);
    } catch (err) {
      setError(err.message || "Unable to load movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const movies = useMemo(() => {
    const parts = collection?.parts || [];

    const filtered = parts.filter((movie) => {
      const title = movie.title || movie.original_title || "";
      return title.toLowerCase().includes(search.toLowerCase());
    });

    return [...filtered].sort((a, b) => {
      if (sort === "rating") {
        return (b.vote_average || 0) - (a.vote_average || 0);
      }

      if (sort === "title") {
        return (a.title || "").localeCompare(b.title || "");
      }

      return (a.release_date || "").localeCompare(b.release_date || "");
    });
  }, [collection, search, sort]);

  const averageRating = collection?.parts?.length
    ? (
        collection.parts.reduce(
          (sum, movie) => sum + Number(movie.vote_average || 0),
          0
        ) / collection.parts.length
      ).toFixed(1)
    : "0.0";

  return (
    <div className="app">
      <header
        className="hero"
        style={
          collection?.backdrop_path
            ? {
                backgroundImage: `linear-gradient(90deg, #050505 5%, rgba(5,5,5,.75) 50%, rgba(5,5,5,.3)), url(${BACKDROP_BASE}${collection.backdrop_path})`
              }
            : undefined
        }
      >
        <div className="hero-content">
          <p className="eyebrow">TMDB COLLECTION API</p>
          <h1>{collection?.name || "Movie Collection"}</h1>
          <p>
            Movies loaded from the TMDB Collection Details endpoint and
            displayed in a responsive React list.
          </p>
        </div>
      </header>

      <main className="container">
        {loading && (
          <section className="state">
            <div className="spinner" />
            <h2>Loading movies...</h2>
            <p>Connecting to the TMDB Collection API.</p>
          </section>
        )}

        {!loading && error && (
          <section className="state error">
            <h2>Could not load the collection</h2>
            <p>{error}</p>
            <div className="commands">
              <code>server/.env</code>
              <span>→</span>
              <code>TMDB_READ_ACCESS_TOKEN=...</code>
            </div>
            <button onClick={loadMovies}>Retry</button>
          </section>
        )}

        {!loading && !error && collection && (
          <>
            <section className="stats">
              <div>
                <span>Total Movies</span>
                <strong>{collection.parts?.length || 0}</strong>
              </div>
              <div>
                <span>Average Rating</span>
                <strong>★ {averageRating}</strong>
              </div>
              <div>
                <span>Collection ID</span>
                <strong>{collection.id}</strong>
              </div>
            </section>

            <section className="toolbar">
              <input
                type="search"
                placeholder="Search movie..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="release">Release Date</option>
                <option value="rating">Rating</option>
                <option value="title">Title</option>
              </select>
            </section>

            <div className="heading-row">
              <div>
                <p className="eyebrow">MOVIE LIST</p>
                <h2>{collection.name}</h2>
              </div>
              <span>{movies.length} results</span>
            </div>

            <MovieList
              movies={movies}
              imageBase={IMAGE_BASE}
              onSelect={setSelectedMovie}
            />
          </>
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          imageBase={IMAGE_BASE}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <footer>
        <p>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </footer>
    </div>
  );
}