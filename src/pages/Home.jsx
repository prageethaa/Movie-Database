import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import {
  searchMovies,
  getTrendingMovies,
} from "../services/api";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    getTrendingMovies().then(setTrending);
  }, []);

  const handleSearch = async (query) => {
    const data = await searchMovies(query);
    setMovies(data);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: trending[0]?.Poster
          ? `url(${trending[0].Poster})`
          : "none",
        backgroundSize: "cover",
      }}
    >
      <div
        style={{
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(0,0,0,0.8)",
          minHeight: "100vh",
          padding: "20px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1>🎬 MOVIE DB</h1>
        </div>

        <SearchBar onSearch={handleSearch} />

        <h2>🔥 Trending</h2>
        <div className="movies">
          {(movies.length ? movies : trending).map((m) => (
            <MovieCard key={m.imdbID} movie={m} />
          ))}
        </div>
      </div>
    </div>
  );
}