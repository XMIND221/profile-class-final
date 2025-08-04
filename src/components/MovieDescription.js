import React from 'react';
import { useParams, Link } from 'react-router-dom';
import movies from '../data/movies';

function MovieDescription() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <p>Film non trouvé.</p>;

  return (
    <div>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="Trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <br />
      <Link to="/">⬅ Retour à la liste</Link>
    </div>
  );
}

export default MovieDescription;
