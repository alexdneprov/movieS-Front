import { useState } from "react";

interface MovieSearchItem {
  id: number;
  title: string;
  releaseDate: string;
  posterUrl: string;
  rating: number;
}

interface SearchPageProps {
  token: string;
}

export const SearchPage = ({ token }: SearchPageProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MovieSearchItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8080/api/tmdb/search?query=${encodeURIComponent(query)}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const addToMyMovies = async (movie: MovieSearchItem) => {
  try {
    const detailRes = await fetch(`http://localhost:8080/api/tmdb/movie/${movie.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const fullMovie = await detailRes.json();

    const saveRes = await fetch("http://localhost:8080/api/movies/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title: fullMovie.title,
        overview: fullMovie.overview,
        releaseYear: fullMovie.releaseDate ? parseInt(fullMovie.releaseDate.split('-')[0]) : 0,
        rating: fullMovie.rating
      })
    });

    if (saveRes.ok) alert("Added!");
  } catch (err) {
    console.error(err);
  }
};

  return (
  <div style={{ 
    backgroundColor: "#000", 
    minHeight: "100vh", 
    color: "#fff", 
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif" 
  }}>
    <h2 style={{ textAlign: "center", color: "#e50914", marginBottom: "30px" }}>Global Search</h2>
    
    <form onSubmit={handleSearch} style={{ 
      display: "flex", 
      justifyContent: "center", 
      marginBottom: "50px" 
    }}>
      <input 
        type="text"
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="Type movie name..." 
        style={{ 
          padding: "12px 20px", 
          width: "300px", 
          borderRadius: "4px 0 0 4px", 
          border: "1px solid #333",
          background: "#141414",
          color: "#fff"
        }}
      />
      <button type="submit" style={{ 
        padding: "12px 25px", 
        backgroundColor: "#e50914", 
        color: "#fff", 
        border: "none", 
        borderRadius: "0 4px 4px 0",
        cursor: "pointer",
        fontWeight: "bold"
      }}>
        Search
      </button>
    </form>

    
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", 
      gap: "25px",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      {results.map((movie) => (
        <div key={movie.id} style={{ 
          background: "#181818", 
          borderRadius: "8px", 
          overflow: "hidden", 
          border: "1px solid #222",
          display: "flex",
          flexDirection: "column"
        }}>
          <img 
            src={movie.posterUrl || "https://via.placeholder.com/200x300"} 
            alt={movie.title} 
            style={{ width: "100%", height: "300px", objectFit: "cover" }} 
          />
          <div style={{ padding: "15px" }}>
            <h4 style={{ margin: "0 0 10px 0", fontSize: "1rem", height: "2.4em", overflow: "hidden" }}>
              {movie.title}
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#999", fontSize: "0.8rem", marginBottom: "10px" }}>
              <span>{movie.releaseDate?.split('-')[0]}</span>
              <span style={{ color: "#46d369", fontWeight: "bold" }}>★ {movie.rating.toFixed(1)}</span>
            </div>
            <button 
              onClick={() => addToMyMovies(movie)}
              style={{ 
                width: "100%", 
                padding: "8px", 
                background: "transparent", 
                color: "#fff", 
                border: "1px solid #444", 
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              + Add
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

};