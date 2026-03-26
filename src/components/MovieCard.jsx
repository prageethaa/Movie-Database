import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`} style={{ color: "white" }}>
      <div
        style={{
          maxWidth: "180px",
          margin: "auto",
          background: "#1c1c1c",
          borderRadius: "10px",
          overflow: "hidden",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "scale(1.1)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "scale(1)")
        }
      >
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/200"
          }
          alt=""
          style={{ width: "100%" }}
        />
        <h4 style={{ padding: "10px" }}>{movie.Title}</h4>
      </div>
    </Link>
  );
}