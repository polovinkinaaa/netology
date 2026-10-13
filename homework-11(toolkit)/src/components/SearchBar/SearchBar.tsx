import { type SubmitEvent, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../store/store.ts";
import { fetchSearch } from "../../../store/searchSlice.ts";
import "./SearchBar.css";
const SearchBar = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [title, setTitle] = useState("");
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(fetchSearch(title));
  };

  return (
    <div className="search-bar">
      <form className="add-product" onSubmit={handleSubmit}>
        <label htmlFor="title">Название фильма</label>
        <input
          name="title"
          id="title"
          type="text"
          required
          autoFocus
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <div className="form-actions">
          <button type="submit">Найти</button>
        </div>
      </form>
    </div>
  );
};
export default SearchBar;
