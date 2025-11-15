import React, { useEffect, useState } from 'react';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import { fetchFilms } from './api/ghibli';

function InnerApp() {
  const [films, setFilms] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const { favorites } = useFavorites();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchFilms()
      .then(data => { if (mounted) { setFilms(data); setFiltered(data); } })
      .catch(err => { console.error(err); if (mounted) setFilms([]); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) return setFiltered(films);
    setFiltered(films.filter(f => f.title.toLowerCase().includes(q) || (f.description || '').toLowerCase().includes(q)));
  }, [query, films]);

  return (
    <div className="min-h-screen bg-ghibli-grad p-6">
      <Header title="Ghibli Movies" onSearch={setQuery} searchValue={query} />

      <main className="max-w-6xl mx-auto mt-6 grid gap-6 grid-cols-1 lg:grid-cols-3">
        <section className="lg:col-span-2">
          {loading ? <p className="text-center text-gray-600">Cargando películas...</p> : <MovieList films={filtered} onSelect={setSelected} />}
        </section>
        <aside className="lg:col-span-1 space-y-4">
          <MovieDetails movie={selected} onClose={() => setSelected(null)} />

          <div className="p-4 rounded-2xl bg-white/75 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800">Favoritas ({favorites.length})</h3>
            <ul className="mt-2 space-y-2 max-h-48 overflow-auto">
              {favorites.length === 0 && <li className="text-sm text-gray-500">Aún no tienes favoritas</li>}
              {favorites.map(f => (
                <li key={f.id} className="text-sm text-gray-700">{f.title} <span className="text-xs text-gray-400">({f.release_date})</span></li>
              ))}
            </ul>
          </div>

          <footer className="text-xs text-gray-500">
            API: <a className="underline" href="https://ghibliapi.vercel.app/films" target="_blank" rel="noreferrer">ghibliapi.vercel.app/films</a>
          </footer>
        </aside>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <InnerApp />
    </FavoritesProvider>
  );
}
