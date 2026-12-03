import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store.ts";
import { fetchMovie } from "../../store/movieSlice.ts";
import { useEffect } from "react";
import Loader from "../../components/Loader/Loader.tsx";
import "./MoviePage.css";
import Banner from "../../components/Banner/Banner.tsx";

const MoviePage = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { movie, status, error } = useSelector(
    (state: RootState) => state.movie,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchMovie(id));
    }
  }, [id, dispatch]);

  return (
    <div className="movie-page">
      {status === "loading" && <Loader />}
      {status === "failed" && <Banner message={error} />}
      {status === "succeeded" && movie && movie.imdbID === id && (
        <div className="movie-page__content">
          <img
            className="movie-page__poster"
            src={movie.Poster}
            alt={movie.Title}
          />
          <div className="movie-page__info">
            <h1 className="movie-page__title">{movie.Title}</h1>
            <p className="movie-page__rating">IMDb: {movie.imdbRating}</p>
            <dl className="movie-page__details">
              <dt className="movie-page__label">Год выпуска</dt>
              <dd className="movie-page__value">{movie.Year}</dd>
              <dt className="movie-page__label">Жанр</dt>
              <dd className="movie-page__value">{movie.Genre}</dd>
              <dt className="movie-page__label">Продолжительность</dt>
              <dd className="movie-page__value">{movie.Runtime}</dd>
              <dt className="movie-page__label">Режиссер</dt>
              <dd className="movie-page__value">{movie.Director}</dd>
              <dt className="movie-page__label">Актеры</dt>
              <dd className="movie-page__value">{movie.Actors}</dd>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};
export default MoviePage;
