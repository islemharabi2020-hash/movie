import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieList from "./movielist";
import AddMovie from "./addmovie";
import MovieDetails from "./moviedetails"; // New page component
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
    <Router>
      <div className="app">
        <h1 className="title">🎬 IslemFlix</h1>

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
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

                <MovieList
                  movies={movies}
                  searchTerm={searchTerm}
                  ratingFilter={ratingFilter}
                />
                <AddMovie onAdd={addMovie} />
              </>
            }
          />

          {/* Movie Details Page */}
          <Route path="/movie/:title" element={<MovieDetails movies={movies} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
