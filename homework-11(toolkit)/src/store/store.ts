import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./searchSlice.ts";
import favouriteReducer from "./favouriteSlice.ts";
export const store = configureStore({
  reducer: {
    search: searchReducer,
    favourite: favouriteReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
