import React, { useState } from "react";
import MovieList from "/movielist";
import AddMovie from "/addmovie";
import moviesData from "./movies";
import "./App.css";

const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  return (
    <div className="app">
      <h1 className="title">🎬 IslemFlix</h1>

      {/* 🔍 Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="rating-filter">
          <label>Min rating:</label>
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={i < ratingFilter ? "star filled" : "star"}
              onClick={() => setRatingFilter(i + 1)}
            >
              ★
            </span>
          ))}
          <button onClick={() => setRatingFilter(0)}>Reset</button>
        </div>
      </div>

      {/* 🎥 Movie List */}
      <MovieList
        movies={movies}
        searchTerm={searchTerm}
        ratingFilter={ratingFilter}
      />

      {/* ➕ Add Movie Form (moved below the list) */}
      <AddMovie onAdd={addMovie} />
    </div>
  );
};

export default App;
