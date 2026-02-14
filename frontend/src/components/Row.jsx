import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../componentCSS/row.css";

export default function Row({ title, fetchUrl, moviesProp }) {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (fetchUrl) {
      fetch(fetchUrl)
        .then((res) => res.json())
        .then((data) => setMovies(data.results || []));
    }
  }, [fetchUrl]);

  const moviesToShow = moviesProp || movies;

  if (!moviesToShow.length) return null;

  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>

      <div className="row-posters">
        {moviesToShow.map((movie) => (
          <img
            key={movie.id}
            className="row-poster"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            onClick={() => navigate(`/movie/${movie.id}`)}
            style={{ cursor: "pointer" }}
          />
        ))}
      </div>
    </div>
  );
}
