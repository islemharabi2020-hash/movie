import React from "react";
import "./App.css";

const MovieCard = ({ movie }) => {
  const getStarColor = (index) => {
    if (movie.rating >= 4) return "#FFD700"; // gold
    if (movie.rating === 3) return "#C0C0C0"; // silver
    return "#777"; // gray
  };

  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} className="movie-img" />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.year}</p>
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              style={{
                color: i < movie.rating ? getStarColor(i) : "#333",
              }}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
