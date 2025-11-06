import React from "react";
import MovieCard from "./moviecard";
import "./App.css";

const MovieList = ({ movies, searchTerm, ratingFilter }) => {
  const filtered = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      m.rating >= ratingFilter
  );

  return (
    <div className="movie-list">
      {filtered.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
      {filtered.length === 0 && <p className="no-results">No movies found 🎬</p>}
    </div>
  );
};

export default MovieList;
