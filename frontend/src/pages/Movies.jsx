import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ShowsBanner from "../components/ShowsBanner";
import Row from "../components/Row";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const TV_GENRES = [
  { id: 18, name: "Drama" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 10765, name: "Sci-Fi & Fantasy" },
  { id: 10759, name: "Action & Adventure" }
];

function Shows() {
  const [selectedGenre, setSelectedGenre] = useState(18);
  const [featuredShow, setFeaturedShow] = useState(null);

  useEffect(() => {
    async function fetchFeatured() {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=${selectedGenre}&sort_by=popularity.desc`
      );
      const data = await res.json();

      // Pick a random show like Netflix
      setFeaturedShow(
        data.results[Math.floor(Math.random() * data.results.length)]
      );
    }

    fetchFeatured();
  }, [selectedGenre]);

  return (
    <div className="page">
      <Navbar />

      <main className="main-content">
        <ShowsBanner
          show={featuredShow}
          genres={TV_GENRES}
          selectedGenre={selectedGenre}
          onGenreSelect={setSelectedGenre}
        />

        <Row
          title="Trending in Genre"
          fetchUrl={`https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=${selectedGenre}&sort_by=popularity.desc`}
        />

        <Row
          title="Top Rated in Genre"
          fetchUrl={`https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=${selectedGenre}&sort_by=vote_average.desc`}
        />

        <Row
          title="Latest in Genre"
          fetchUrl={`https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=${selectedGenre}&sort_by=first_air_date.desc`}
        />

        <Row
          title="All Shows in Genre"
          fetchUrl={`https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_genres=${selectedGenre}`}
        />

        <Row
          title="Popular Worldwide"
          fetchUrl={`https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Shows;
