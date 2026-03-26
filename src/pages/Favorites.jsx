import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>⭐ Favorite Movies</h1>

      {favorites.length === 0 ? (
        <p>No favorites added</p>
      ) : (
        <div className="movies">
          {favorites.map((m) => (
            <MovieCard key={m.imdbID} movie={m} />
          ))}
        </div>
      )}
    </div>
  );
}