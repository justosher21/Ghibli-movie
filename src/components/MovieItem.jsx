import React from 'react';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';
import { StarIcon as StarOutline } from '@heroicons/react/24/outline';
import { useFavorites } from '../context/FavoritesContext';
import { motion } from 'framer-motion';

export default function MovieItem({ movie, onSelect }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.some(f => f.id === movie.id);

  return (
    <motion.article
      onClick={() => onSelect(movie)}
      layout
      whileHover={{ y: -6 }}
      className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-sm cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-800">{movie.title}</h3>
          <p className="text-xs text-gray-500 mt-1">{movie.release_date} · {movie.director}</p>
          <p className="mt-3 text-sm text-gray-700 line-clamp-4">{movie.description}</p>
        </div>
        <div className="flex flex-col items-center">
          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorite(movie); }}
            className="p-1 rounded-md"
            aria-label="toggle favorite"
          >
            {isFav ? <StarSolid className="w-6 h-6 text-ghibliGold drop-shadow" /> : <StarOutline className="w-6 h-6 text-gray-300" />}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
