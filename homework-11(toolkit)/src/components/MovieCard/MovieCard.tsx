import "./MovieCard.css";
import type { SearchMovie } from "../../types/movie.ts";
import {
  addFavourite,
  removeFavourite,
  selectIsFavourite,
} from "../../store/favouriteSlice.ts";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import { Link } from "react-router-dom";
const MovieCard = ({ movie }: { movie: SearchMovie }) => {
  const isFavorite = useSelector((state: RootState) =>
    selectIsFavourite(state, movie.imdbID),
  );
  const dispatch = useDispatch();
  const handleFavoriteClick = () => {
    if (isFavorite) {
      dispatch(removeFavourite(movie.imdbID));
    } else {
      dispatch(addFavourite(movie));
    }
  };
  return (
    <div className="movie-card">
      <img
        className="movie-card__poster"
        src={movie.Poster}
        alt={movie.Title}
      />
      <div className="movie-card__info">
        <div className="movie-card__text">
          <Link className="movie-card__link" to={`/movie/${movie.imdbID}`}>
            <h2 className="movie-card__title">{movie.Title}</h2>
          </Link>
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
          onClick={handleFavoriteClick}
        >
          {isFavorite ? "❤︎" : "♡"}
        </button>
      </div>
    </div>
  );
};
export default MovieCard;
