import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";
import "../componentCSS/moviedetail.css";

const API_KEY = import.meta.env.VITE_TMDB_KEY;
const IMG_BASE = "https://image.tmdb.org/t/p/original";
const POSTER_BASE = "https://image.tmdb.org/t/p/w500";

export default function ShowDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);

  const { watchlist, addToWatchlist, removeFromWatchlist } =
    useContext(WatchlistContext);

  useEffect(() => {
    async function fetchShow() {
      const res = await fetch(
        `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`
      );
      const data = await res.json();
      setShow(data);
    }

    fetchShow();
  }, [id]);

  if (!show) return <div className="loading">Loading...</div>;

  const isInWatchlist = watchlist.some(
    (item) => item.id === show.id
  );

  return (
    <div
      className="detail-page"
      style={{
        backgroundImage: show.backdrop_path
          ? `url(${IMG_BASE}${show.backdrop_path})`
          : "none"
      }}
    >
      <div className="detail-overlay">
        <div className="detail-content">

          {/* Poster */}
          <img
            className="detail-poster"
            src={
              show.poster_path
                ? `${POSTER_BASE}${show.poster_path}`
                : "/no-image.png"
            }
            alt={show.name}
          />

          {/* Info */}
          <div className="detail-info">
            <h1>{show.name}</h1>

            <p className="detail-meta">
              ⭐ {show.vote_average} | {show.first_air_date}
            </p>

            <p className="detail-meta">
              📺 Seasons: {show.number_of_seasons} | Episodes: {show.number_of_episodes}
            </p>

            <p className="detail-genres">
              🎭 {show.genres?.map(g => g.name).join(", ")}
            </p>

            <p className="detail-overview">
              {show.overview}
            </p>

            <div className="detail-buttons">

              {/* Play */}
              <button
                className="play-btn"
                onClick={() => navigate(`/watch/${show.id}`)}
              >
                ▶ Play
              </button>

              {/* Watchlist Toggle */}
              {isInWatchlist ? (
                <button
                  className="watchlist-btn remove"
                  onClick={() => removeFromWatchlist(show.id)}
                >
                  ✓ Remove from Watchlist
                </button>
              ) : (
                <button
                  className="watchlist-btn"
                  onClick={() => addToWatchlist(show)}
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
