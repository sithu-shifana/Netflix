import { useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";
import Row from "../components/Row";

export default function Watchlist() {
  const { watchlist } = useContext(WatchlistContext);

  return (
    <div className="watchlist-page">
      {watchlist.length === 0 ? (
        <h2 style={{ color: "white", paddingTop: "120px" }}>
          Your watchlist is empty 😢
        </h2>
      ) : (
        <Row
          title="My Watchlist"
          moviesProp={watchlist}
        />
      )}
    </div>
  );
}
