import "./MovieCard.css";
import type { SearchMovie } from "../../types/movie.ts";
const MovieCard = ({ movie }: { movie: SearchMovie }) => {
  const isFavorite = false;
  return (
    <div className="movie-card">
      <img
        className="movie-card__poster"
        src={movie.Poster}
        alt={movie.Title}
      />
      <div className="movie-card__info">
        <div className="movie-card__text">
          <h2 className="movie-card__title">{movie.Title}</h2>
          <p className="movie-card__meta">
            {movie.Year}, {movie.Type}
          </p>
        </div>
        <button
          className={
            isFavorite
              ? "movie-card__favorite movie-card__favorite_active"
              : "movie-card__favorite"
          }
          type="button"
          aria-label="В избранное"
        >
          {isFavorite ? "❤︎" : "♡"}
        </button>
      </div>
    </div>
  );
};
export default MovieCard;
