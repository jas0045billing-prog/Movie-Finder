import { Link } from "react-router-dom";
function MovieCard({movie})
{
    return(
        <Link to={`/movie/${movie.imdbID}`} className="movie-card">
            <img
        src={
          movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster" }
        alt={movie.Title}
        onError={(e) => {
          e.target.src = "https://placehold.co/300X450?text=No+Poster";}
        }
      />
       <h3>{movie.Title}</h3>

      <p>{movie.Year}</p>
      </Link>

    );
}
export default MovieCard;