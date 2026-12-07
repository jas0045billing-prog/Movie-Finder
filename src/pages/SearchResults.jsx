import { useEffect , useState } from "react";
import { useSearchParams } from "react-router-dom";

import { searchMovies } from "../api";
import MovieCard from "../components/MovieCard";

function SearchResults()
{
    const [searchParams] = useSearchParams();

    const query = searchParams.get("q");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        setMovies([]);
        setError(err.message);
      }

      setLoading(false);
    }
    if (query) {
      fetchMovies();
    }
  }, [query]);
  return(
    <div className="results">

      <h1>Search Results: {query}</h1>

      {loading && <p>Loading movies...</p>}

      {error && <p>{error}</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
         ))}
      </div>

    </div>
  );
}
export default SearchResults;