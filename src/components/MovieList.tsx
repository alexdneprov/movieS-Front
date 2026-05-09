import { Movie } from "../api/moviesApi";

interface Props {
  movies: Movie[];
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
}

export const MovieList = ({ movies, onEdit, onDelete }: Props) => (
  <div style={{ padding: "20px", backgroundColor: "#141414", borderRadius: "8px", marginTop: "20px" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", color: "#fff", textAlign: "left" }}>
      <thead>
        <tr style={{ borderBottom: "2px solid #333" }}>
          <th style={{ padding: "12px" }}>Title</th>
          <th style={{ padding: "12px" }}>Year</th>
          <th style={{ padding: "12px" }}>Rating</th>
          <th style={{ padding: "12px" }}>Overview</th>
          <th style={{ padding: "12px" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {movies.length === 0 ? (
          <tr>
            <td colSpan={5} style={{ padding: "20px", textAlign: "center" }}>No movies in your collection yet.</td>
          </tr>
        ) : (
          movies.map((m) => (
            <tr key={m.id} style={{ borderBottom: "1px solid #222" }}>
              <td style={{ padding: "12px", fontWeight: "bold" }}>{m.title}</td>
              <td style={{ padding: "12px" }}>{m.releaseYear}</td>
              <td style={{ padding: "12px", color: "#46d369" }}>★ {m.rating?.toFixed(1)}</td>
              <td style={{ padding: "12px", fontSize: "0.85rem", color: "#ccc", maxWidth: "300px" }}>
                <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {m.overview}
                </div>
              </td>
              <td style={{ padding: "12px" }}>
                <button 
                  onClick={() => onEdit(m)}
                  style={{ marginRight: "10px", cursor: "pointer", background: "none", border: "1px solid #007bff", color: "#007bff", borderRadius: "4px", padding: "4px 8px" }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => m.id && onDelete(m.id)}
                  style={{ cursor: "pointer", background: "none", border: "1px solid #e50914", color: "#e50914", borderRadius: "4px", padding: "4px 8px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);