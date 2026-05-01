import { useEffect, useState } from "react";

export default function MovieCard({ movie }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=c67014ab&i=${movie.imdbID}`
      );
      const data = await res.json();
      setDetails(data);
    };

    fetchDetails();
  }, [movie.imdbID]);

  return (
    <div className="card">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/150"
        }
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>

      {details && (
        <>
          <p>⭐ Rating: {details.imdbRating}</p>
          <p>🎭 Genre: {details.Genre}</p>
        </>
      )}
    </div>
  );
}