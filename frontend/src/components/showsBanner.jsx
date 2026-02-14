import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../componentCSS/showBanner.css";

const IMG_BASE = "https://image.tmdb.org/t/p/original";

export default function ShowsBanner({
  show,
  genres,
  selectedGenre,
  onGenreSelect
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!show) return null;

  const backgroundImage = show.backdrop_path
    ? `url(${IMG_BASE}${show.backdrop_path})`
    : "none";

  return (
    <div
      className="bannershow"
      style={{ backgroundImage }}
    >
      {/* TOP SECTION */}
      <div className="banner-top-wrapper">
        <div className="banner-top">
          <h1 className="banner-page-title">TV Shows</h1>

          <div className="genre-dropdown">
            <button
              className="genre-btn"
              onClick={() => setOpen((prev) => !prev)}
            >
              Genres
            </button>

            {open && (
              <div className="genre-popup">
                {genres.map((genre) => (
                  <div
                    key={genre.id}
                    className={`genre-item ${
                      selectedGenre === genre.id ? "active" : ""
                    }`}
                    onClick={() => {
                      onGenreSelect(genre.id);
                      setOpen(false);
                    }}
                  >
                    {genre.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="banner-bottom">
        <h1 className="banner-title">
          {show.name || show.title}
        </h1>

        <p className="banner-description">
          {show.overview?.length > 200
            ? show.overview.substring(0, 200) + "..."
            : show.overview}
        </p>

        <div className="banner-buttons">
          <button
            className="play-btn"
            onClick={() => navigate(`/watch/${show.id}`)}
          >
            ▶ Play
          </button>

          <button
            className="info-btn"
            onClick={() => navigate(`/tv/${show.id}`)}
          >
            ℹ More Info
          </button>
        </div>
      </div>

      <div className="fade-bottom"></div>
    </div>
  );
}
