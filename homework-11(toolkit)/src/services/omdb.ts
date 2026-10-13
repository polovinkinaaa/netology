import type { SearchMovie } from "../types/movie.ts";

const API_KEY = "64405bd2";

type SearchResponse = {
  Search?: SearchMovie[];
  Response: "True" | "False";
  totalResults?: string;
  Error?: string;
};

export async function searchMovies(query: string): Promise<SearchMovie[]> {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`,
  );
  if (!response.ok) {
    throw new Error("Ошибка запроса");
  }
  const data = (await response.json()) as SearchResponse;
  if (data.Response === "False") {
    if (data.Error === "Movie not found!") {
      return [];
    }
    throw new Error(data.Error ?? "Ошибка запроса");
  }
  return data.Search ?? [];
}
