import React from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function Header({ title, onSearch, searchValue }) {
  return (
    <header className="bg-gradient-to-r from-ghibliBlue/30 via-ghibliPink/20 to-ghibliGold/10 backdrop-blur-sm p-6 rounded-b-2xl shadow-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800">{title}</h1>
          <p className="text-sm text-gray-600">Explora las películas del Studio Ghibli</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              aria-label="Buscar películas"
              placeholder="Buscar películas, director..."
              value={searchValue}
              onChange={e => onSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-full border border-gray-200 shadow-sm w-72 focus:outline-none focus:ring-2 focus:ring-ghibliBlue/40"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
