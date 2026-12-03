import SearchBar from "../../components/SearchBar/SearchBar.tsx";
import "./SearchPage.css";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import Loader from "../../components/Loader/Loader.tsx";
import MovieCard from "../../components/MovieCard/MovieCard.tsx";
import type { SearchMovie } from "../../types/movie.ts";
import Banner from "../../components/Banner/Banner.tsx";

const SearchPage = () => {
  const movies: SearchMovie[] = useSelector(
    (state: RootState) => state.search.movies,
  );
  const { query, status, error } = useSelector(
    (state: RootState) => state.search,
  );
  return (
    <div className="search-page">
      <SearchBar />
      <div className="search-page__results">
        {status === "idle" && <Banner message={"Введите название"} />}
        {status === "loading" && <Loader />}
        {status === "failed" && <Banner message={error} />}
        {status === "succeeded" && movies.length === 0 && (
          <Banner message={`По запросу «${query}» ничего не найдено`} />
        )}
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
