import { useEffect, useState } from "react";
import { getMovies, addMovie, updateMovie, deleteMovie, Movie } from "../api/moviesApi";
import { MovieList } from "../components/MovieList";

interface Props {
  token: string;
}

export const MoviesPage = ({ token }: Props) => {
  const [movies, setMovies] = useState<Movie[]>([]);

  const fetchMovies = async () => {
    try {
      const data = await getMovies(token);
      setMovies(data); 
    } catch (err) {
      console.error("Failed to fetch movies", err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [token]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteMovie(id, token);
      fetchMovies();
    } catch (err) {
      console.error("Failed to delete movie", err);
    }
  };

  const handleEdit = async (movie: Movie) => {
    
    const title = prompt("New title", movie.title);
    if (!title) return;

    const yearStr = prompt("New release year", String(movie.releaseYear));
    if (!yearStr) return;

    const ratingStr = prompt("New rating (0.0 - 10.0)", String(movie.rating));
    if (!ratingStr) return;

    const releaseYear = Number(yearStr);
    const rating = Number(ratingStr);

    if (isNaN(releaseYear) || isNaN(rating)) {
      alert("Year and Rating must be numbers");
      return;
    }

    if (movie.id !== undefined) {
      try {
        
        await updateMovie(movie.id, { 
          title, 
          releaseYear, 
          rating, 
          overview: movie.overview 
        }, token);
        fetchMovies();
      } catch (err) {
        console.error("Failed to update movie", err);
      }
    }
  };

  const handleAdd = async () => {
    const title = prompt("Movie title");
    if (!title) return;

    const yearStr = prompt("Release year");
    const overview = prompt("Short overview") || "";
    const ratingStr = prompt("Rating");

    const releaseYear = Number(yearStr || 0);
    const rating = Number(ratingStr || 0);

    try {
      await addMovie({ title, releaseYear, overview, rating }, token);
      fetchMovies();
    } catch (err) {
      console.error("Failed to add movie", err);
    }
  };

  return (
    <div style={{ padding: "40px", backgroundColor: "#000", minHeight: "100vh", color: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h2 style={{ color: "#e50914", margin: 0 }}>My Collection</h2>
        <button 
          onClick={handleAdd}
          style={{ 
            padding: "10px 20px", 
            backgroundColor: "#e50914", 
            color: "#fff", 
            border: "none", 
            borderRadius: "4px", 
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          + Add Manually
        </button>
      </div>
      
      <MovieList movies={movies} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};