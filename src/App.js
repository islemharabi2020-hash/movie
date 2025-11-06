import React, { useState } from "react";
import MovieList from "./movielist";
import AddMovie from "./addmovie";
import moviesData from "./movies";
import "./App.css";

const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // Add a new movie
  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  // Handle search and rating filter
  const handleSearch = (e) => setSearchTerm(e.target.value);
  const handleRatingChange = (e) => setRatingFilter(Number(e.target.value));

  return (
    <div className="app">
      <h1>🎬 IslemFlix</h1>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={handleSearch}
        />

        <select value={ratingFilter} onChange={handleRatingChange}>
          <option value={0}>All Ratings</option>
          <option value={1}>⭐ 1+</option>
          <option value={2}>⭐ 2+</option>
          <option value={3}>⭐ 3+</option>
          <option value={4}>⭐ 4+</option>
          <option value={5}>⭐ 5</option>
        </select>
      </div>

      {/* Movie List */}
      <MovieList
        movies={movies}
        searchTerm={searchTerm}
        ratingFilter={ratingFilter}
      />

      {/* Add Movie */}
      <AddMovie onAdd={addMovie} />
    </div>
  );
};

export default App;
