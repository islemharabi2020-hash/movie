import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.title}`}>
        <img src={movie.image} alt={movie.title} className="movie-img" />
      </Link>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.year}</p>
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={i < movie.rating ? "star filled" : "star"}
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
