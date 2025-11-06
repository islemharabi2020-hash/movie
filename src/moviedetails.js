import React from "react";
import { useParams, Link } from "react-router-dom";
import "./App.css";

const MovieDetails = ({ movies }) => {
  const { title } = useParams();
  const movie = movies.find((m) => m.title === title);

  if (!movie) {
    return <h2>Movie not found 😢</h2>;
  }

  return (
    <div className="details-container">
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>

      {/* 🎥 Trailer Video */}
      <div className="trailer">
        <iframe
          width="560"
          height="315"
          src={movie.trailer}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      {/* ⬅ Back Button */}
      <Link to="/" className="back-btn">⬅ Back to Home</Link>
    </div>
  );
};

export default MovieDetails;
