const BASE_URL = "http://localhost:8080/api/movies";

export interface Movie {
  id?: number;
  title: string;
  overview: string;
  releaseYear: number;
  rating: number;
}

export async function getMovies(token: string): Promise<Movie[]> {
  const res = await fetch(BASE_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function addMovie(movie: Movie, token: string): Promise<Movie> {
  const res = await fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(movie),
  });
  return res.json();
}

export async function updateMovie(id: number, movie: Movie, token: string) {
  const res = await fetch(`${BASE_URL}/update/${id}`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(movie),
  });
  return res.json();
}

export async function deleteMovie(id: number, token: string) {
  await fetch(`${BASE_URL}/delete/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}