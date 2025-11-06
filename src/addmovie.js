import React, { useState } from "react";

const AddMovie = ({ onAdd }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    year: "",
    description: "",
    image: "",
    rating: 0,
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.image) {
      onAdd({ ...newMovie, rating: Number(newMovie.rating) });
      setNewMovie({ title: "", year: "", description: "", image: "", rating: 0 });
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={newMovie.title} onChange={handleChange} />
      <input name="year" placeholder="Year" value={newMovie.year} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={newMovie.image} onChange={handleChange} />
      <input name="rating" type="number" min="0" max="5" placeholder="Rating" value={newMovie.rating} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={newMovie.description} onChange={handleChange}></textarea>
      <button type="submit">Add Movie</button>
    </form>
  );
};

export default AddMovie;
