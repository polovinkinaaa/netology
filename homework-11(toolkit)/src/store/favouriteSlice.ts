import type { FavouriteState, SearchMovie } from "../types/movie.ts";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store.ts";

const initialState: FavouriteState = {
  movies: [],
};

const favouriteSlice = createSlice({
  name: "favourite",
  initialState: initialState,
  reducers: {
    addFavourite: (state, action: PayloadAction<SearchMovie>) => {
      const exists = state.movies.some(
        (m) => m.imdbID === action.payload.imdbID,
      );
      if (!exists) {
        state.movies.push(action.payload);
      }
    },
    removeFavourite: (state, action: PayloadAction<string>) => {
      state.movies = state.movies.filter((m) => m.imdbID !== action.payload);
    },
  },
});

export const selectIsFavourite = (state: RootState, id: string) =>
  state.favourite.movies.some((movie) => movie.imdbID === id);

export const { addFavourite, removeFavourite } = favouriteSlice.actions;
export default favouriteSlice.reducer;
