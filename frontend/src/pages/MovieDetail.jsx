import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";
import "../componentCSS/moviedetail.css";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  const { watchlist, addToWatchlist, removeFromWatchlist } =
    useContext(WatchlistContext);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <div className="loading">Loading...</div>;

  const isInWatchlist = watchlist.some((item) => item.id === movie.id);

  return (
    <div
      className="detail-page"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <div className="detail-overlay">
        <div className="detail-content">
          <img
            className="detail-poster"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />

          <div className="detail-info">
            <h1>{movie.title}</h1>

            <p className="detail-meta">
              ⭐ {movie.vote_average} | {movie.release_date} | ⏱ {movie.runtime} min
            </p>

            <p className="detail-genres">
              🎭 {movie.genres?.map((g) => g.name).join(", ")}
            </p>

            <p className="detail-overview">{movie.overview}</p>

            <div className="detail-buttons">
              <button
                className="play-btn"
                onClick={() => navigate(`/watch/${movie.id}`)}
              >
                ▶ Play
              </button>

              {isInWatchlist ? (
                <button
                  className="watchlist-btn remove"
                  onClick={() => removeFromWatchlist(movie.id)}
                >
                  ✓ Remove from Watchlist
                </button>
              ) : (
                <button
                  className="watchlist-btn"
                  onClick={() => addToWatchlist(movie)}
                >
                  + Add to Watchlist
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
