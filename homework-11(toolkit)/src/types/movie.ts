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

export type Movie = SearchMovie & {
  Genre: string;
  Runtime: string;
  Director: string;
  Actors: string;
  imdbRating: string;
};

export type MovieState = {
  movie: Movie | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};
