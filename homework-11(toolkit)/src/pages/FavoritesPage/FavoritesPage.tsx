import MovieCard from "../../components/MovieCard/MovieCard.tsx";
import type { SearchMovie } from "../../types/movie.ts";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import "./FavouritesPages.css";
import Banner from "../../components/Banner/Banner.tsx";

const FavoritesPage = () => {
  const movies: SearchMovie[] = useSelector(
    (state: RootState) => state.favourite.movies,
  );
  return (
    <div className="favorites-page">
      <h1 className="favorites-page__title">Выбранное вами</h1>
      <div className="favorites-page__results">
        {movies.length === 0 && <Banner message="В избранном пока пусто" />}
        {movies.length > 0 && (
          <div className="favorites-page__results__movies">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default FavoritesPage;
