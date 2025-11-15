import React from 'react';
import MovieItem from './MovieItem';

export default function MovieList({ films, onSelect }) {
  if (!films) return <p className="text-center text-gray-500">Cargando...</p>;
  if (films.length === 0) return <p className="text-center text-gray-500">No hay películas que coincidan.</p>;

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {films.map(f => (
        <MovieItem key={f.id} movie={f} onSelect={onSelect} />
      ))}
    </section>
  );
}
