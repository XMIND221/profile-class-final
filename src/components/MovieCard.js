import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 10, margin: 10 }}>
      <h3>{movie.title}</h3>
      <img src={movie.image} alt={movie.title} style={{ width: '200px' }} />
      <br />
      <Link to={`/description/${movie.id}`}>Voir la description</Link>
    </div>
  );
}

export default MovieCard;
