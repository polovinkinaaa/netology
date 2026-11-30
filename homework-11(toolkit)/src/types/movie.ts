export type SearchMovie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export type SearchState = {
  query: string;
  movies: SearchMovie[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

export type FavouriteState = {
  movies: SearchMovie[];
};
