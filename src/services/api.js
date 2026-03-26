const API_KEY = "6ad81e2b";

export async function searchMovies(query) {
  if (!query) return [];

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  );
  const data = await res.json();
  return data.Search || [];
}

export async function getMovieDetails(id) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );
  return res.json();
}

const trendingIds = [
  "tt4154796",
  "tt0816692",
  "tt1375666",
  "tt0133093",
  "tt7286456",
];

export async function getTrendingMovies() {
  const movies = await Promise.all(
    trendingIds.map(async (id) => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      );
      return res.json();
    })
  );
  return movies;
}