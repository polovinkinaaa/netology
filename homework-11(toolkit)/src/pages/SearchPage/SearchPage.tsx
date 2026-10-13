import SearchBar from "../../components/SearchBar/SearchBar.tsx";
import "./SearchPage.css";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import Loader from "../../components/Loader/Loader.tsx";

const SearchPage = () => {
  const status = useSelector((state: RootState) => state.search.status);
  return (
    <div className="search-page">
      <SearchBar />
      <div className="search-page__results">
        {status === "loading" && <Loader />}
      </div>
    </div>
  );
};
export default SearchPage;
