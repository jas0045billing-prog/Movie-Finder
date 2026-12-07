
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { getMovie } from "../api";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDetails() {
      try {
        const data = await getMovie(id);
        setMovie(data);
      } catch (err) {
        setError(err.message);
      }

      setLoading(false);
    }

    fetchDetails();
  }, [id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="details">

      <Link to="/">← Back to Home</Link>

      <h1>{movie.Title}</h1>

      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <p><b>Year:</b> {movie.Year}</p>

      <p><b>Genre:</b> {movie.Genre}</p>

      <p><b>Director:</b> {movie.Director}</p>

      <p><b>Actors:</b> {movie.Actors}</p>

      <p><b>Rating:</b> {movie.imdbRating}</p>

      <p><b>Plot:</b> {movie.Plot}</p>

    </div>
  );
}

export default MovieDetails;
