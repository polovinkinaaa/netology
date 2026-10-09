import { BrowserRouter, Route, Routes } from "react-router-dom";
import SearchPage from "./pages/SearchPage/SearchPage.tsx";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage.tsx";
import MoviePage from "./pages/MoviePage/MoviePage.tsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.tsx";
import Header from "./components/Header/Header.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Header />
        <div className="page">
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/movie/:id" element={<MoviePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
