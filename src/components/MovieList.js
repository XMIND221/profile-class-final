import React from 'react';
import movies from '../data/movies';
import MovieCard from './MovieCard';

function MovieList() {
  return (
    <div>
      <h2>Liste des films</h2>
      <div style={{ display: 'flex', gap: 20 }}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieList;
