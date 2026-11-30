import MovieCard from "../../components/MovieCard/MovieCard.tsx";
import type { SearchMovie } from "../../types/movie.ts";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import "./FavouritesPages.css";

const FavoritesPage = () => {
  const movies: SearchMovie[] = useSelector(
    (state: RootState) => state.favourite.movies,
  );
  return (
    <div className="favorites-page">
      <div className="favorites-page__results">
        <div className="favorites-page__results__movies">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default FavoritesPage;
