import SearchBar from "../../components/SearchBar/SearchBar.tsx";
import "./SearchPage.css";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import Loader from "../../components/Loader/Loader.tsx";
import MovieCard from "../../components/MovieCard/MovieCard.tsx";
import type { SearchMovie } from "../../types/movie.ts";

const SearchPage = () => {
  const movies: SearchMovie[] = useSelector(
    (state: RootState) => state.search.movies,
  );
  const status = useSelector((state: RootState) => state.search.status);
  return (
    <div className="search-page">
      <SearchBar />
      <div className="search-page__results">
        {status === "loading" && <Loader />}
        <div className="search-page__results__movies">
          {status === "succeeded" &&
            movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </div>
      </div>
    </div>
  );
};
export default SearchPage;
