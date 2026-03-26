import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  useEffect(() => {
    if (!movie) return;
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(favs.some((f) => f.imdbID === movie.imdbID));
  }, [movie]);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFav) {
      favs = favs.filter((f) => f.imdbID !== movie.imdbID);
    } else {
      favs.push(movie);
    }

    localStorage.setItem("favorites", JSON.stringify(favs));
    setIsFav(!isFav);
  };

  const openTrailer = () => {
    const query = `${movie.Title} trailer`;
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    window.open(url, "_blank");
  };

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${movie.Poster})`,
        backgroundSize: "cover",
      }}
    >
      <div
        style={{
          backdropFilter: "blur(15px)",
          backgroundColor: "rgba(0,0,0,0.8)",
          minHeight: "100vh",
          padding: "40px",
        }}
      >
        <button onClick={() => navigate(-1)}>⬅ Back</button>

        <div style={{ display: "flex", gap: "40px" }}>
          <img src={movie.Poster} alt="" style={{ width: "300px" }} />

          <div>
            <h1>{movie.Title}</h1>
            <p>{movie.Plot}</p>

            <p>⭐ {movie.imdbRating}</p>
            <p>🎭 {movie.Actors}</p>
            <p>🎬 {movie.Director}</p>
            <p>🎞 {movie.Genre}</p>
            <p><b>⏱ Runtime:</b> {movie.Runtime}</p>
            <p><b>🌍 Language:</b> {movie.Language}</p>
            <p><b>🏆 Awards:</b> {movie.Awards}</p>

            <button
              onClick={openTrailer}
              style={{
                marginTop: "15px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#e50914",
                color: "white",
                cursor: "pointer",
              }}
            >
              🎬 Watch Trailer
            </button>

            <button
              onClick={toggleFavorite}
              style={{
                marginTop: "10px",
                marginLeft: "10px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: isFav ? "#555" : "#e50914",
                color: "white",
                cursor: "pointer",
              }}
            >
              {isFav ? "⭐ Remove Favorite" : "⭐ Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}