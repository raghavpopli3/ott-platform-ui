import { useState } from "react";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);

  const searchMovies = async (query) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=c67014ab&s=${query}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="app">
      <h1>🎬 Movie Explorer</h1>

      <SearchBar onSearch={searchMovies} />

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}