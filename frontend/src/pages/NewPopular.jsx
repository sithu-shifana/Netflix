import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Row from "../components/Row";
const API_KEY = import.meta.env.VITE_TMDB_KEY;


// Dummy pages (you can create real ones later)
function NewPopular() {
  return(
    <div >
        <Navbar />
  
        <main className="main-content">
  

<Row
  title="Top 10 Movies in India Today"
  fetchUrl={`https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}&region=IN`}
/>

<Row
  title="New on Netflix"
  fetchUrl={`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&region=IN`}
/>

<Row
  title="Coming Next Week"
  fetchUrl={`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&region=IN`}
/>

<Row
  title="Worth The Wait"
  fetchUrl={`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`}
/>

<Row
  title="Coming This Week"
  fetchUrl={`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&region=IN`}
/>

            
        </main>
  
        <Footer/>
      </div>
  )
}

export default NewPopular