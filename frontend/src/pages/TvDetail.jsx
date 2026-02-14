import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../componentCSS/moviedetail.css";

const API_KEY = import.meta.env.VITE_TMDB_KEY;
const IMG_BASE = "https://image.tmdb.org/t/p/original";
const POSTER_BASE = "https://image.tmdb.org/t/p/w500";

export default function TvDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);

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
          <img
            className="detail-poster"
            src={`${POSTER_BASE}${show.poster_path}`}
            alt={show.name}
          />

          <div className="detail-info">
            <h1>{show.name}</h1>

            <p className="detail-meta">
              ⭐ {show.vote_average} | {show.first_air_date}
            </p>

            <p className="detail-genres">
              🎭 {show.genres?.map(g => g.name).join(", ")}
            </p>

            <p className="detail-overview">
              {show.overview}
            </p>

            <div className="detail-buttons">
              <button
                className="play-btn"
                onClick={() => navigate(`/watch-tv/${show.id}`)}
              >
                ▶ Play
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
