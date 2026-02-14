import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../componentCSS/watch.css";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

export default function WatchTv() {
  const { id } = useParams();
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/tv/${id}/videos?api_key=${API_KEY}`
    )
      .then(res => res.json())
      .then(data => {
        const trailer = data.results.find(
          video => video.type === "Trailer" && video.site === "YouTube"
        );
        if (trailer) setVideoKey(trailer.key);
      });
  }, [id]);

  if (!videoKey)
    return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div className="watchPage">
      <div className="videoContainer">
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}`}
          title="TV Trailer"
          allowFullScreen
        />
      </div>
    </div>
  );
}
