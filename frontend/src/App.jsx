import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Shows from "./pages/Shows";
import Movies from "./pages/Movies";
import Games from "./pages/Games";
import NewPopular from "./pages/NewPopular";
import MyList from "./pages/MyList";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Language from "./pages/Language";
import MovieDetail from "./pages/MovieDetail";
import Watch from "./pages/watch";
import Watchlist from "./pages/watchlist";
import ShowDetail from "./pages/ShowDetail";


function App() {
  const { user } = useContext(AuthContext);

  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/home" /> : <Login />}
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/home" /> : <Login />}
        />
        <Route
          path="/home"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/shows"
          element={user ? <Shows /> : <Navigate to="/login" />}
        />
        <Route
          path="/movies"
          element={user ? <Movies /> : <Navigate to="/login" />}
        />
        <Route
          path="/games"
          element={user ? <Games /> : <Navigate to="/login" />}
        />
        <Route
          path="/new"
          element={user ? <NewPopular /> : <Navigate to="/login" />}
        />
        <Route
          path="/mylist"
          element={user ? <MyList /> : <Navigate to="/login" />}
        />
        <Route
          path="/languages"
          element={user ? <Language /> : <Navigate to="/login" />}
        />
        <Route
          path="/search"
          element={user ? <Search /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={user ? <Profile /> : <Navigate to="/login" />}
        />
        <Route
  path="/movie/:id"
  element={user ? <MovieDetail /> : <Navigate to="/login" />}
/>
<Route
  path="/watch/:id"
  element={user ? <Watch /> : <Navigate to="/login" />}
/>
<Route
  path="/watchlist"
  element={user ? <Watchlist /> : <Navigate to="/login" />}
/>
<Route
  path="/tv/:id"
  element={user ? <ShowDetail /> : <Navigate to="/login" />}
/>


      </Routes>

      {user && <Footer />}
    </>
  );
}

export default App;
