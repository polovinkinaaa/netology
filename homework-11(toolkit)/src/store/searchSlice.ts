import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { SearchState } from "../types/movie.ts";
import { searchMovies } from "../services/omdb.ts";

const initialState: SearchState = {
  query: "",
  movies: [],
  status: "idle",
  error: null,
};

export const fetchSearch = createAsyncThunk(
  "search/fetchSearch",
  (query: string) => searchMovies(query),
);

const searchSlice = createSlice({
  name: "search",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearch.pending, (state, action) => {
        state.status = "loading";
        state.query = action.meta.arg;
        state.error = null;
      })
      .addCase(fetchSearch.rejected, (state, action) => {
        state.status = "failed";
        state.movies = [];
        state.error = action.error.message ?? "Ошибка запроса";
      })
      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.movies = action.payload;
      });
  },
});

export default searchSlice.reducer;
