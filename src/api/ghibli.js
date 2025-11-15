const BASE = 'https://ghibliapi.vercel.app/films';

export async function fetchFilms() {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error('Error fetching films');
  return res.json();
}

export async function fetchFilmById(id) {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error('Error fetching film');
  return res.json();
}
