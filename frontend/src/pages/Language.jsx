import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Row from "../components/Row";
import '../componentCSS/Language.css'

const API_KEY = import.meta.env.VITE_TMDB_KEY;

function Language() {
  const [preference, setPreference] = useState("original"); // original | dubbing | subtitles
  const [language, setLanguage] = useState("en");

  const discoverUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=${language}`;

  const LANGUAGES = [
  { label: "English", value: "en" },
  { label: "Hindi", value: "hi" },
  { label: "Korean", value: "ko" },
  { label: "Japanese", value: "ja" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
];


  return (
    <div className="page">
      <Navbar />

      <main className="main-content">

        {/* Filters */}

        <div className="language-filters">
          <h1 style={{paddingRight:390}}>Browse by Lanuages</h1>

          <h2>select Preferences</h2>
          <select value={preference} onChange={(e) => setPreference(e.target.value)}>
            <option value="original">Original Language</option>
            <option value="dubbing">Dubbing</option>
            <option value="subtitles">Subtitles</option>
          </select>

          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic rows */}
        <Row
          fetchUrl={discoverUrl}
        />

        <Row
          fetchUrl={`${discoverUrl}&sort_by=vote_average.desc`}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Language;
