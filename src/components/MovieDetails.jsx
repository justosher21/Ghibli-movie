import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function MovieDetails({ movie, onClose }) {
  if (!movie) {
    return (
      <div className="p-4 rounded-2xl bg-white/60 border border-gray-100">
        <p className="text-sm text-gray-600">Selecciona una película para ver detalles</p>
      </div>
    )
  }

  return (
    <aside className="p-4 rounded-2xl bg-white/75 border border-gray-100 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{movie.title}</h2>
          <p className="text-sm text-gray-600 mt-1">Director: {movie.director} · {movie.release_date}</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
          <XMarkIcon className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      <p className="mt-4 text-gray-700 text-sm">{movie.description}</p>
      <div className="mt-4 text-xs text-gray-500">Productor: {movie.producer}</div>
    </aside>
  );
}
