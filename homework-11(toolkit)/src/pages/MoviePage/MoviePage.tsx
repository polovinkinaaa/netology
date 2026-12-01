import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store.ts";
import { fetchMovie } from "../../store/movieSlice.ts";
import { useEffect } from "react";
import Loader from "../../components/Loader/Loader.tsx";

const MoviePage = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { movie, status, error } = useSelector(
    (state: RootState) => state.movie,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchMovie(id));
    }
  }, [id, dispatch]);

  return (
    <div className="movie-page">
      {status === "loading" && <Loader />}
      {status === "failed" && <p>{error}</p>}
      {status === "succeeded" && movie && <h1>{movie.Title}</h1>}
    </div>
  );
};
export default MoviePage;
