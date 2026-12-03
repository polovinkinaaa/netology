import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { MovieState } from "../types/movie.ts";
import { searchMovie } from "../services/omdb.ts";

const initialState: MovieState = {
  movie: null,
  status: "idle",
  error: null,
};

export const fetchMovie = createAsyncThunk("movie/movieSearch", (id: string) =>
  searchMovie(id),
);

const movieSlice = createSlice({
  name: "movie",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovie.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMovie.rejected, (state, action) => {
        state.status = "failed";
        state.movie = null;
        state.error = action.error.message ?? "Ошибка запроса";
      })
      .addCase(fetchMovie.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.movie = action.payload;
      });
  },
});

export default movieSlice.reducer;
