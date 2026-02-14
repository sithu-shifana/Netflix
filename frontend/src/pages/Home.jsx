import HomeBanner from "../components/HomeBanner";
import Navbar from "../components/Navbar";
import Row from "../components/Row";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

export default function Home() {
  return (
    <div className="page">
      <Navbar isHome={true} />

      <main className="main-content">
        <HomeBanner />
     <div className='movie-container'>
        <Row
          title="Trending Now"
          fetchUrl={`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`}
        />

        <Row
          title="Top Rated"
          fetchUrl={`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`}
        />

        <Row
          title="Popular on Netflix"
          fetchUrl={`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`}
        />
      

        <Row
          title="Upcoming"
          fetchUrl={`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`}
        />
        </div>
      </main>

    </div>
  );
}
