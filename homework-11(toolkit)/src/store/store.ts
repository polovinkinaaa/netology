import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./searchSlice.ts";
import favouriteReducer from "./favouriteSlice.ts";
import movieReducer from "./movieSlice.ts";
export const store = configureStore({
  reducer: {
    search: searchReducer,
    favourite: favouriteReducer,
    movie: movieReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
