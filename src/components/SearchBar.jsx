import { useState, useEffect } from "react";
import { searchMovies } from "../services/api";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 3) {
        setSuggestions([]);
        return;
      }
      const data = await searchMovies(query);
      setSuggestions(data.slice(0, 5));
    };
    fetchSuggestions();
  }, [query]);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSuggestions([]);
    onSearch(query);
  };

  return (
    <div style={{ width: "350px", margin: "0 auto", position: "relative" }}>
      <div style={{ display: "flex" }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search movies..."
          style={{
            flex: 1,
            padding: "12px",
            background: "#222",
            color: "white",
            border: "none",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "12px",
            background: "#e50914",
            color: "white",
            border: "none",
          }}
        >
          Search
        </button>
      </div>

      {suggestions.length > 0 && (
        <div style={{ background: "#222" }}>
          {suggestions.map((m) => (
            <div
              key={m.imdbID}
              onClick={() => handleSearch(m.Title)}
              style={{ padding: "10px", cursor: "pointer" }}
            >
              {m.Title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}